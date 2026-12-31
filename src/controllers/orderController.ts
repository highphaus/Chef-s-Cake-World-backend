import { Request, Response } from 'express';
import mongoose from 'mongoose';
import { Order, OrderStatus, PaymentMethod, PaymentStatus } from '../models/Order.js';
import { OrderAttempt } from '../models/OrderAttempt.js';
import { Branch } from '../models/Branch.js';
import { Product } from '../models/Product.js';
import { Cart } from '../models/Cart.js';
import { AuthenticatedRequest } from '../middleware/authMiddleware.js';
import { UserRole } from '../models/User.js';
import { generateOrderAccessToken, verifyOrderAccessToken } from '../config/security.js';
import { resolveBranchByPincode } from '../services/branchLocator.js';
import { createRazorpayOrder } from '../services/razorpayService.js';
import { dispatchOrderCreatedNotifications, dispatchOrderStatusChangeNotification } from '../services/notificationService.js';
import { calculateVariantPrice } from './cartController.js';
import { EXCEL_SEED_PRODUCTS } from '../seed/excelSeedProducts.js';

const getExcelPriceForWeight = (
  excelItem: (typeof EXCEL_SEED_PRODUCTS)[number],
  weight: string,
  isEggless = false
): number => {
  const wp =
    isEggless && excelItem.egglessWeightPrices
      ? excelItem.egglessWeightPrices
      : excelItem.weightPrices || {};
  if (typeof wp[weight] === 'number' && wp[weight] > 0) return wp[weight];
  const lower = String(weight || '').toLowerCase().trim();
  if (lower.includes('piece') && wp['1 Piece']) return wp['1 Piece'];
  if (lower.includes('400') && wp['400g']) return wp['400g'];
  if (lower.includes('800') && wp['800g']) return wp['800g'];
  if ((lower.includes('500') || lower.includes('0.5')) && wp['500g']) return wp['500g'];
  if (lower.includes('1 kg') && wp['1 kg']) return wp['1 kg'];
  const base =
    isEggless && typeof excelItem.egglessBasePrice === 'number' && excelItem.egglessBasePrice > 0
      ? excelItem.egglessBasePrice
      : excelItem.basePrice;
  return calculateVariantPrice(base, weight || '500g');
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

      const itemIsEggless = Boolean(item.isEggless);

      if (dbProd) {
        resolvedName = dbProd.name;
        resolvedImage = resolvedImage || dbProd.images?.[0] || '';
        resolvedSlug = dbProd.slug;
        verifiedUnitPrice = excelProd
          ? getExcelPriceForWeight(excelProd, weight, itemIsEggless && Boolean(excelProd.egglessAvailable))
          : calculateVariantPrice(dbProd.basePrice, weight);
      } else if (excelProd) {
        resolvedName = excelProd.name;
        resolvedImage = resolvedImage || excelProd.images?.[0] || '';
        resolvedSlug = excelProd.slug;
        verifiedUnitPrice = getExcelPriceForWeight(
          excelProd,
          weight,
          itemIsEggless && Boolean(excelProd.egglessAvailable)
        );
      } else if (isCustomOrAddon || Number(item.unitPrice) > 0) {
        const isCustomCake = pid.startsWith('custom-cake') || slug === 'custom-cake';
        const rounded = Math.round(Number(item.unitPrice) || 0);
        verifiedUnitPrice = isCustomCake ? Math.max(0, rounded) : Math.max(1, rounded);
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

    // No GST, delivery fee, coupon, or offer discount applied
    const tax = 0;
    const cleanCoupon = '';
    const discount = 0;
    const totalAmount = Math.max(0, calculatedSubtotal);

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
      accessToken: generateOrderAccessToken(order.orderNumber),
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

export const getOrderById = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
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

    const tokenParam =
      (req.headers['x-order-token'] as string) ||
      (typeof req.query.token === 'string' ? req.query.token : '');

    const adminRoles: string[] = [
      UserRole.SUPER_ADMIN,
      UserRole.ADMIN,
      UserRole.BRANCH_MANAGER,
      UserRole.BRANCH_STAFF,
      UserRole.DELIVERY_STAFF,
    ];
    const isStaff = Boolean(req.user && adminRoles.includes(req.user.role));
    const isOwner = Boolean(
      req.user &&
        ((order.customer?.userId &&
          String(order.customer.userId) === String(req.user._id)) ||
          (order.customer?.email &&
            req.user.email &&
            order.customer.email.toLowerCase() === req.user.email.toLowerCase()))
    );
    const hasValidOrderToken = verifyOrderAccessToken(tokenParam, order.orderNumber);

    if (!isStaff && !isOwner && !hasValidOrderToken) {
      res.status(401).json({
        success: false,
        message: 'Authentication or valid order access token is required to view this order.',
      });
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

export const updateOrderAdmin = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const orFilters: any[] = [{ orderNumber: id }];
    if (mongoose.Types.ObjectId.isValid(id)) {
      orFilters.push({ _id: id });
    }
    const order = await Order.findOne({ $or: orFilters });
    if (!order) {
      res.status(404).json({ success: false, message: 'Order not found' });
      return;
    }

    const body = req.body || {};
    const previousStatus = order.orderStatus;

    if (body.customer) {
      if (body.customer.name !== undefined) order.customer.name = String(body.customer.name).trim();
      if (body.customer.email !== undefined) order.customer.email = String(body.customer.email).toLowerCase().trim();
      if (body.customer.phone !== undefined) order.customer.phone = String(body.customer.phone).trim();
    }
    if (body.deliveryAddress) {
      const addr = body.deliveryAddress;
      if (addr.house !== undefined) order.deliveryAddress.house = String(addr.house).trim();
      if (addr.street !== undefined) order.deliveryAddress.street = String(addr.street).trim();
      if (addr.area !== undefined) order.deliveryAddress.area = String(addr.area).trim();
      if (addr.city !== undefined) order.deliveryAddress.city = String(addr.city).trim();
      if (addr.pincode !== undefined) order.deliveryAddress.pincode = String(addr.pincode).trim();
      if (addr.landmark !== undefined) order.deliveryAddress.landmark = String(addr.landmark).trim();
    }
    if (body.branch) {
      if (body.branch.branchId !== undefined) order.branch.branchId = body.branch.branchId;
      if (body.branch.branchName !== undefined) order.branch.branchName = String(body.branch.branchName).trim();
      if (body.branch.phone !== undefined) order.branch.phone = String(body.branch.phone).trim();
      if (body.branch.address !== undefined) order.branch.address = String(body.branch.address).trim();
    }
    if (body.deliveryType === 'DELIVERY' || body.deliveryType === 'PICKUP') {
      order.deliveryType = body.deliveryType;
    }
    if (body.deliveryDate !== undefined) order.deliveryDate = String(body.deliveryDate).trim();
    if (body.deliverySlot !== undefined) order.deliverySlot = String(body.deliverySlot).trim();
    if (body.orderNotes !== undefined) order.orderNotes = String(body.orderNotes);
    if (body.totalAmount !== undefined && !Number.isNaN(Number(body.totalAmount))) {
      order.totalAmount = Math.max(0, Number(body.totalAmount));
    }
    if (body.paymentStatus && Object.values(PaymentStatus).includes(body.paymentStatus)) {
      order.paymentStatus = body.paymentStatus;
    }
    if (body.orderStatus && Object.values(OrderStatus).includes(body.orderStatus)) {
      order.orderStatus = body.orderStatus;
    }

    order.timeline.push({
      status: order.orderStatus,
      timestamp: new Date(),
      updatedBy: req.user ? `${req.user.name} (${req.user.role})` : 'Admin',
      note: String(body.editNote || 'Order details updated in Admin Panel'),
    });

    await order.save();
    if (previousStatus !== order.orderStatus) {
      await dispatchOrderStatusChangeNotification(order, previousStatus, order.orderStatus);
    }

    res.status(200).json({ success: true, message: 'Order updated successfully', order });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error updating order' });
  }
};

export const deleteOrderAdmin = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const orFilters: any[] = [{ orderNumber: id }];
    if (mongoose.Types.ObjectId.isValid(id)) {
      orFilters.push({ _id: id });
    }
    const order = await Order.findOne({ $or: orFilters });
    if (!order) {
      res.status(404).json({ success: false, message: 'Order not found' });
      return;
    }

    await Order.deleteOne({ _id: order._id });
    res.status(200).json({ success: true, message: `Order ${order.orderNumber} deleted successfully.` });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error deleting order' });
  }
};

export const deleteWhatsAppAttemptAdmin = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const orFilters: any[] = [{ attemptRef: id }];
    if (mongoose.Types.ObjectId.isValid(id)) {
      orFilters.push({ _id: id });
    }
    await OrderAttempt.deleteOne({ $or: orFilters });
    res.status(200).json({ success: true, message: 'WhatsApp activity record deleted.' });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error deleting attempt' });
  }
};

export const getOrderItemImage = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id, index } = req.params;
    const idx = Math.max(0, Number(index) || 0);
    const orFilters: any[] = [{ orderNumber: id }];
    if (mongoose.Types.ObjectId.isValid(id)) {
      orFilters.push({ _id: id });
    }
    const order = await Order.findOne({ $or: orFilters }).select('items').lean();
    const imgSrc = order?.items?.[idx]?.productImage;
    if (!imgSrc) {
      res.status(404).send('Image not found');
      return;
    }
    if (imgSrc.startsWith('http://') || imgSrc.startsWith('https://')) {
      res.redirect(302, imgSrc);
      return;
    }
    const match = imgSrc.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);
    if (!match) {
      if (imgSrc.startsWith('/')) {
        const frontendBase = (process.env.FRONTEND_URL || 'https://www.chefscakeworld.com').replace(/\/+$/, '');
        res.redirect(302, encodeURI(`${frontendBase}${imgSrc}`));
        return;
      }
      res.status(404).send('Unsupported image format');
      return;
    }
    const buffer = Buffer.from(match[2], 'base64');
    res.setHeader('Content-Type', match[1]);
    res.setHeader('Cache-Control', 'public, max-age=86400');
    res.send(buffer);
  } catch {
    res.status(500).send('Could not load order image');
  }
};

const stripInlineOrderImages = (orders: any[]) =>
  orders.map((ord) => {
    if (!ord || !Array.isArray(ord.items)) return ord;
    return {
      ...ord,
      items: ord.items.map((item: any, idx: number) =>
        item && typeof item.productImage === 'string' && item.productImage.startsWith('data:image/')
          ? {
              ...item,
              productImage: `/api-proxy/orders/${encodeURIComponent(ord.orderNumber || String(ord._id))}/item-image/${idx}`,
            }
          : item
      ),
    };
  });

export const getBranchOrders = async (req: Request, res: Response): Promise<void> => {
  try {
    const branchKey = String(req.params.branchCode || '').trim();
    const branchDoc = branchKey.match(/^[0-9a-fA-F]{24}$/)
      ? await Branch.findById(branchKey).select('_id name').lean()
      : await Branch.findOne({ branchCode: branchKey.toUpperCase() }).select('_id name').lean();

    const shortToken = branchDoc
      ? branchDoc.name.replace(/^Chef's Cake World[\s,\-]+/i, '').trim()
      : branchKey;

    const rawOrders = await Order.find({
      $or: [
        ...(branchDoc ? [{ 'branch.branchId': branchDoc._id }] : []),
        { 'branch.branchId': branchKey.toUpperCase() },
        { 'branch.branchName': { $regex: shortToken, $options: 'i' } }
      ]
    })
      .select('-timeline -__v')
      .sort({ createdAt: -1 })
      .limit(100)
      .lean();

    res.set('Cache-Control', 'private, no-store');
    res.status(200).json({ success: true, orders: stripInlineOrderImages(rawOrders) });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error fetching branch orders' });
  }
};

export const getAllOrdersAdmin = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const limit = Math.min(150, Math.max(1, Number(req.query.limit) || 120));
    const rawOrders = await Order.find()
      .select('-timeline -__v')
      .sort({ createdAt: -1 })
      .limit(limit)
      .lean();

    res.set('Cache-Control', 'private, no-store');
    res.status(200).json({ success: true, orders: stripInlineOrderImages(rawOrders) });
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

