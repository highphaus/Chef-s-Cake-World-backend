import { Request, Response } from 'express';
import mongoose from 'mongoose';
import { Order, OrderStatus, PaymentMethod, PaymentStatus } from '../models/Order.js';
import { OrderAttempt } from '../models/OrderAttempt.js';
import { Branch } from '../models/Branch.js';
import { Product } from '../models/Product.js';
import { Cart } from '../models/Cart.js';
import { AuthenticatedRequest } from '../middleware/authMiddleware.js';
import { resolveBranchByPincode } from '../services/branchLocator.js';
import { createRazorpayOrder } from '../services/razorpayService.js';
import { dispatchOrderCreatedNotifications, dispatchOrderStatusChangeNotification } from '../services/notificationService.js';
import { calculateVariantPrice } from './cartController.js';
import { EXCEL_SEED_PRODUCTS } from '../seed/excelSeedProducts.js';

const COUPON_RULES: Record<string, { type: 'percent' | 'flat'; value: number; minSubtotal: number }> = {
  WELCOME10: { type: 'percent', value: 10, minSubtotal: 0 },
  CHEF10: { type: 'percent', value: 10, minSubtotal: 0 },
  CHEF15: { type: 'percent', value: 15, minSubtotal: 500 },
  CAKE15: { type: 'percent', value: 15, minSubtotal: 500 },
  SWEET100: { type: 'flat', value: 100, minSubtotal: 500 },
};

const getExcelPriceForWeight = (excelItem: (typeof EXCEL_SEED_PRODUCTS)[number], weight: string): number => {
  const wp = excelItem.weightPrices || {};
  if (typeof wp[weight] === 'number' && wp[weight] > 0) return wp[weight];
  const lower = String(weight || '').toLowerCase().trim();
  if (lower.includes('piece') && wp['1 Piece']) return wp['1 Piece'];
  if (lower.includes('400') && wp['400g']) return wp['400g'];
  if (lower.includes('800') && wp['800g']) return wp['800g'];
  if ((lower.includes('500') || lower.includes('0.5')) && wp['500g']) return wp['500g'];
  if (lower.includes('1 kg') && wp['1 kg']) return wp['1 kg'];
  return calculateVariantPrice(excelItem.basePrice, weight || '500g');
};

export const createOrder = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const {
      orderNumber: requestedOrderNumber,
      customerName,
      customerEmail,
      customerPhone,
      deliveryAddress,
      deliveryType = 'DELIVERY',
      deliveryDate,
      deliverySlot,
      paymentMethod = PaymentMethod.WHATSAPP,
      items,
      couponCode,
      orderNotes,
      selectedBranchId,
      branchInfo,
    } = req.body;

    if (!customerName || !customerEmail || !customerPhone || !items || items.length === 0) {
      res.status(400).json({ success: false, message: 'Missing required customer or cake order details.' });
      return;
    }

    if (!deliveryDate || !deliverySlot) {
      res.status(400).json({ success: false, message: 'Please select a delivery date and preferred time slot.' });
      return;
    }

    let branchDoc: any = null;
    let deliveryFee = 0;
    const dbReady = mongoose.connection.readyState === 1;

    const findFallbackBranch = async () => {
      if (selectedBranchId && dbReady) {
        const key = String(selectedBranchId).trim();
        if (mongoose.Types.ObjectId.isValid(key)) {
          const byId = await Branch.findById(key).lean();
          if (byId) return byId;
        }
        const byCode = await Branch.findOne({ branchCode: key.toUpperCase() }).lean();
        if (byCode) return byCode;
      }
      if (dbReady) {
        const firstActive = await Branch.findOne({ isActive: true }).lean();
        if (firstActive) return firstActive;
      }
      return {
        _id: branchInfo?.branchCode || selectedBranchId || 'CCW-KL-07',
        name: branchInfo?.name || "Chef's Cake World, Alamcode",
        phone: branchInfo?.phone || '+91 98479 60677',
        address: branchInfo?.address || 'Alamcode Junction, NH66, Trivandrum, Kerala',
        city: branchInfo?.city || 'Alamcode',
        state: 'Kerala',
        pincode: deliveryAddress?.pincode || '695102',
        isActive: true,
      };
    };

    // Resolve branch safely across ObjectId, branchCode, pincode, or fallback metadata
    if (deliveryType === 'PICKUP') {
      branchDoc = await findFallbackBranch();
      deliveryFee = 0;
    } else {
      if (!deliveryAddress || !deliveryAddress.pincode) {
        res.status(400).json({ success: false, message: 'Delivery address with pincode is required for home delivery.' });
        return;
      }

      const resolution = dbReady
        ? await resolveBranchByPincode(deliveryAddress.pincode)
        : { isServiceable: false, selectedBranch: null, deliveryFee: 49 };

      if (resolution.isServiceable && resolution.selectedBranch) {
        branchDoc = resolution.selectedBranch;
      } else {
        branchDoc = await findFallbackBranch();
      }
      deliveryFee = 0;
    }

    if (!branchDoc || branchDoc.isActive === false) {
      res.status(400).json({ success: false, message: 'Selected branch is currently unavailable.' });
      return;
    }

    // Lookup DB products only for valid ObjectIds or slugs, plus Excel seed catalog and custom cakes
    const rawProductIds = Array.from(new Set<string>(items.map((i: any) => String(i.productId || ''))));
    const validObjectIds = rawProductIds.filter((id) => mongoose.Types.ObjectId.isValid(id));
    const productSlugs = Array.from(new Set<string>(items.map((i: any) => String(i.productSlug || '')).filter(Boolean)));

    const foundProducts =
      dbReady && (validObjectIds.length > 0 || productSlugs.length > 0)
        ? await Product.find({
            isActive: true,
            $or: [
              ...(validObjectIds.length > 0 ? [{ _id: { $in: validObjectIds } }] : []),
              ...(productSlugs.length > 0 ? [{ slug: { $in: productSlugs } }] : []),
            ],
          })
            .select('name slug basePrice images isActive')
            .lean()
        : [];

    const dbById = new Map(foundProducts.map((p) => [p._id.toString(), p]));
    const dbBySlug = new Map(foundProducts.map((p) => [p.slug, p]));
    const excelBySlug = new Map(EXCEL_SEED_PRODUCTS.map((p) => [p.slug, p]));
    const excelByName = new Map(EXCEL_SEED_PRODUCTS.map((p) => [p.name.toLowerCase(), p]));

    let calculatedSubtotal = 0;
    const validatedItems: any[] = [];

    for (const item of items) {
      const pid = String(item.productId || '');
      const slug = String(item.productSlug || '');
      const nameLower = String(item.productName || '').toLowerCase().trim();
      const weight = String(item.selectedWeight || '500g');

      const dbProd = dbById.get(pid) || (slug ? dbBySlug.get(slug) : undefined);
      const excelProd = (slug ? excelBySlug.get(slug) : undefined) || (nameLower ? excelByName.get(nameLower) : undefined);
      const isCustomOrAddon =
        pid.startsWith('custom-cake') ||
        pid.startsWith('addon-') ||
        pid.startsWith('store_prod_') ||
        slug === 'custom-cake';

      let verifiedUnitPrice = 0;
      let resolvedName = item.productName || 'Celebration Cake';
      let resolvedImage = item.productImage || '';
      let resolvedSlug = slug || pid;

      if (dbProd) {
        resolvedName = dbProd.name;
        resolvedImage = resolvedImage || dbProd.images?.[0] || '';
        resolvedSlug = dbProd.slug;
        verifiedUnitPrice = excelProd
          ? getExcelPriceForWeight(excelProd, weight)
          : calculateVariantPrice(dbProd.basePrice, weight);
      } else if (excelProd) {
        resolvedName = excelProd.name;
        resolvedImage = resolvedImage || excelProd.images?.[0] || '';
        resolvedSlug = excelProd.slug;
        verifiedUnitPrice = getExcelPriceForWeight(excelProd, weight);
      } else if (isCustomOrAddon || Number(item.unitPrice) > 0) {
        verifiedUnitPrice = Math.max(1, Math.round(Number(item.unitPrice) || 0));
      } else {
        res.status(400).json({ success: false, message: `Product "${item.productName || 'cake'}" is unavailable.` });
        return;
      }

      const qty = Math.max(1, Number(item.quantity) || 1);
      const itemTotal = verifiedUnitPrice * qty;
      calculatedSubtotal += itemTotal;

      validatedItems.push({
        productId: dbProd ? dbProd._id : pid || resolvedSlug,
        productName: resolvedName,
        productImage: resolvedImage,
        productSlug: resolvedSlug,
        selectedWeight: weight,
        selectedFlavour: item.selectedFlavour || 'Signature',
        isEggless: item.isEggless ?? true,
        customMessage: item.customMessage || '',
        candlesCount: item.candlesCount || 0,
        accessories: item.accessories || [],
        unitPrice: verifiedUnitPrice,
        quantity: qty,
        totalPrice: itemTotal
      });
    }

    // No GST or delivery surcharge applied
    const tax = 0;
    const cleanCoupon = String(couponCode || '').trim().toUpperCase();
    const couponRule = COUPON_RULES[cleanCoupon];
    let discount = 0;
    if (couponRule && calculatedSubtotal >= couponRule.minSubtotal) {
      discount =
        couponRule.type === 'percent'
          ? Math.round((calculatedSubtotal * couponRule.value) / 100)
          : couponRule.value;
      discount = Math.min(calculatedSubtotal, discount);
    } else if (req.body.discount) {
      discount = Math.min(calculatedSubtotal, Math.max(0, Number(req.body.discount) || 0));
    }
    const totalAmount = Math.max(0, calculatedSubtotal - discount);

    // Unique order number: honor client-supplied CCW-... reference if unused, else generate
    const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, '');
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const cleanedReqOrder = typeof requestedOrderNumber === 'string' && /^CCW-\d{8}-\d{4,}$/.test(requestedOrderNumber.trim())
      ? requestedOrderNumber.trim()
      : '';
    const existingOrderNum = cleanedReqOrder && dbReady ? await Order.exists({ orderNumber: cleanedReqOrder }) : null;
    const orderNumber = cleanedReqOrder && !existingOrderNum ? cleanedReqOrder : `CCW-${dateStr}-${randomSuffix}`;

    const sanitizedAddress = {
      fullName: deliveryAddress?.fullName || customerName.trim(),
      phone: deliveryAddress?.phone || customerPhone.trim(),
      house: deliveryAddress?.house || (deliveryType === 'PICKUP' ? 'Store Pickup' : 'Address'),
      street: deliveryAddress?.street || branchDoc.address || 'Main Road',
      area: deliveryAddress?.area || deliveryAddress?.city || branchDoc.city || 'Kerala',
      city: deliveryAddress?.city || branchDoc.city || 'Alamcode',
      state: deliveryAddress?.state || branchDoc.state || 'Kerala',
      pincode: deliveryAddress?.pincode || branchDoc.pincode || '695102',
      landmark: deliveryAddress?.landmark || '',
      deliveryInstructions: deliveryAddress?.deliveryInstructions || '',
    };

    const order = new Order({
      orderNumber,
      customer: {
        userId: req.user?._id || undefined,
        name: customerName.trim(),
        email: customerEmail.toLowerCase().trim(),
        phone: customerPhone.trim()
      },
      branch: {
        branchId: branchDoc._id,
        branchName: branchDoc.name,
        phone: branchDoc.phone || '+91 98479 60677',
        address: branchDoc.address || ''
      },
      items: validatedItems,
      deliveryAddress: sanitizedAddress,
      deliveryType,
      deliveryDate,
      deliverySlot,
      subtotal: calculatedSubtotal,
      discount,
      deliveryFee,
      tax,
      totalAmount,
      couponCode: cleanCoupon,
      paymentMethod,
      paymentStatus: PaymentStatus.PENDING,
      orderStatus:
        paymentMethod === PaymentMethod.COD || paymentMethod === PaymentMethod.WHATSAPP
          ? OrderStatus.CONFIRMED
          : OrderStatus.PENDING,
      orderNotes: orderNotes || '',
      timeline: [
        {
          status:
            paymentMethod === PaymentMethod.COD || paymentMethod === PaymentMethod.WHATSAPP
              ? OrderStatus.CONFIRMED
              : OrderStatus.PENDING,
          timestamp: new Date(),
          updatedBy: 'System',
          note:
            paymentMethod === PaymentMethod.WHATSAPP
              ? 'Order placed directly via branch WhatsApp.'
              : paymentMethod === PaymentMethod.COD
              ? 'Order placed with Cash on Delivery.'
              : 'Order initiated. Awaiting payment verification.'
        }
      ]
    });

    // If Razorpay, generate gateway order
    let razorpayOrderData: any = null;
    if (paymentMethod === PaymentMethod.RAZORPAY) {
      razorpayOrderData = await createRazorpayOrder({
        amountInPaisa: totalAmount * 100,
        receipt: orderNumber,
        notes: {
          orderNumber,
          customerEmail,
          branchName: branchDoc.name
        }
      });
      order.razorpayOrderId = razorpayOrderData.id;
    }

    if (dbReady) {
      await order.save();

      // Clear cart if user/guest
      if (req.user?._id) {
        await Cart.findOneAndDelete({ userId: req.user._id });
      } else if (req.body.guestId) {
        await Cart.findOneAndDelete({ guestId: req.body.guestId });
      }

      if (order.orderStatus === OrderStatus.CONFIRMED) {
        await dispatchOrderCreatedNotifications(order);
      }
    }

    res.status(201).json({
      success: true,
      message: 'Order created successfully!',
      order: {
        id: order._id,
        orderNumber: order.orderNumber,
        customer: order.customer,
        branch: order.branch,
        items: order.items,
        deliveryAddress: order.deliveryAddress,
        deliveryType: order.deliveryType,
        subtotal: order.subtotal,
        discount: order.discount,
        deliveryFee: order.deliveryFee,
        tax: order.tax,
        totalAmount: order.totalAmount,
        paymentMethod: order.paymentMethod,
        paymentStatus: order.paymentStatus,
        orderStatus: order.orderStatus,
        branchName: order.branch.branchName,
        deliveryDate: order.deliveryDate,
        deliverySlot: order.deliverySlot
      },
      razorpay: razorpayOrderData
        ? {
            orderId: razorpayOrderData.id,
            amount: razorpayOrderData.amount,
            currency: razorpayOrderData.currency,
            keyId: process.env.RAZORPAY_KEY_ID || 'rzp_test_placeholder',
            mock: Boolean(razorpayOrderData.mock),
          }
        : null
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error creating order' });
  }
};

export const getMyOrders = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ success: false, message: 'Authentication required' });
      return;
    }

    const orders = await Order.find({ 'customer.userId': req.user._id })
      .sort({ createdAt: -1 })
      .limit(50)
      .lean();
    res.set('Cache-Control', 'private, no-store');
    res.status(200).json({ success: true, orders });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error fetching orders' });
  }
};

export const getOrderById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const orFilters: any[] = [{ orderNumber: id }];
    if (mongoose.Types.ObjectId.isValid(id)) {
      orFilters.push({ _id: id });
    }
    const order = await Order.findOne({ $or: orFilters }).lean();

    if (!order) {
      res.status(404).json({ success: false, message: 'Order not found.' });
      return;
    }

    res.set('Cache-Control', 'private, no-store');
    res.status(200).json({ success: true, order });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error retrieving order' });
  }
};

export const updateOrderStatus = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { status, note } = req.body;

    if (!Object.values(OrderStatus).includes(status)) {
      res.status(400).json({ success: false, message: 'Invalid order status transition.' });
      return;
    }

    const order = await Order.findById(id);
    if (!order) {
      res.status(404).json({ success: false, message: 'Order not found' });
      return;
    }

    const previousStatus = order.orderStatus;
    order.orderStatus = status;
    order.timeline.push({
      status,
      timestamp: new Date(),
      updatedBy: req.user ? `${req.user.name} (${req.user.role})` : 'Staff',
      note: note || `Order marked as ${status}`
    });

    await order.save();
    await dispatchOrderStatusChangeNotification(order, previousStatus, status);

    res.status(200).json({ success: true, message: `Order status updated to ${status}`, order });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error updating status' });
  }
};

export const getBranchOrders = async (req: Request, res: Response): Promise<void> => {
  try {
    const branchKey = String(req.params.branchCode || '').trim();
    const branchDoc = branchKey.match(/^[0-9a-fA-F]{24}$/)
      ? await Branch.findById(branchKey).select('_id name').lean()
      : await Branch.findOne({ branchCode: branchKey.toUpperCase() }).select('_id name').lean();

    const shortToken = branchDoc
      ? branchDoc.name.replace(/^Chef's Cake World[\s,\-]+/i, '').trim()
      : branchKey;

    const orders = await Order.find({
      $or: [
        ...(branchDoc ? [{ 'branch.branchId': branchDoc._id }] : []),
        { 'branch.branchId': branchKey.toUpperCase() },
        { 'branch.branchName': { $regex: shortToken, $options: 'i' } }
      ]
    })
      .sort({ createdAt: -1 })
      .limit(100)
      .lean();

    res.set('Cache-Control', 'private, no-store');
    res.status(200).json({ success: true, orders });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error fetching branch orders' });
  }
};

export const getAllOrdersAdmin = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const limit = Math.min(250, Math.max(1, Number(req.query.limit) || 200));
    const orders = await Order.find()
      .select('-timeline -__v')
      .sort({ createdAt: -1 })
      .limit(limit)
      .lean();

    res.set('Cache-Control', 'private, no-store');
    res.status(200).json({ success: true, orders });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error fetching admin orders' });
  }
};

export const recordWhatsAppAttempt = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const body = req.body || {};
    const attemptRef =
      typeof body.attemptRef === 'string' && body.attemptRef.trim()
        ? body.attemptRef.trim()
        : `CCW-TRY-${Date.now().toString().slice(-6)}-${Math.floor(100 + Math.random() * 900)}`;

    const dbReady = mongoose.connection.readyState === 1;
    const sanitizedItems = Array.isArray(body.items)
      ? body.items.slice(0, 25).map((item: any) => ({
          productName: String(item.productName || 'Cake'),
          selectedWeight: String(item.selectedWeight || ''),
          selectedFlavour: String(item.selectedFlavour || ''),
          isEggless: Boolean(item.isEggless),
          unitPrice: Number(item.unitPrice) || 0,
          quantity: Math.max(1, Number(item.quantity) || 1),
          totalPrice: Number(item.totalPrice) || 0,
        }))
      : [];

    if (!dbReady) {
      res.status(200).json({ success: true, attempt: { attemptRef, ...body } });
      return;
    }

    const attempt = await OrderAttempt.findOneAndUpdate(
      { attemptRef },
      {
        attemptRef,
        status: ['SENT_TO_WHATSAPP', 'LOGIN_REQUIRED', 'INCOMPLETE_FORM'].includes(body.status)
          ? body.status
          : 'SENT_TO_WHATSAPP',
        reason: String(body.reason || ''),
        source: body.source === 'CUSTOM_CAKE' ? 'CUSTOM_CAKE' : 'CHECKOUT',
        customer: {
          userId: req.user?._id || undefined,
          name: String(body.customer?.name || req.user?.name || 'Guest Customer'),
          email: String(body.customer?.email || req.user?.email || ''),
          phone: String(body.customer?.phone || req.user?.phone || ''),
        },
        branch: {
          branchCode: String(body.branch?.branchCode || ''),
          branchName: String(body.branch?.branchName || "Chef's Cake World"),
          phone: String(body.branch?.phone || ''),
        },
        pincode: String(body.pincode || ''),
        deliveryType: body.deliveryType === 'PICKUP' ? 'PICKUP' : 'DELIVERY',
        items: sanitizedItems,
        totalAmount: Math.max(0, Number(body.totalAmount) || 0),
        orderNumber: String(body.orderNumber || ''),
        whatsappUrl: String(body.whatsappUrl || ''),
      },
      { upsert: true, new: true }
    );

    res.status(201).json({ success: true, attempt });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error logging order attempt' });
  }
};

export const getWhatsAppAttempts = async (_req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const attempts = await OrderAttempt.find()
      .sort({ createdAt: -1 })
      .limit(100)
      .lean();

    res.set('Cache-Control', 'private, no-store');
    res.status(200).json({ success: true, attempts });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error fetching WhatsApp order attempts' });
  }
};

