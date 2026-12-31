import { Response } from 'express';
import mongoose from 'mongoose';
import { Cart } from '../models/Cart.js';
import { Product } from '../models/Product.js';
import { AuthenticatedRequest } from '../middleware/authMiddleware.js';
import { EXCEL_SEED_PRODUCTS } from '../seed/excelSeedProducts.js';

// Weight price multiplier logic
export const calculateVariantPrice = (basePrice: number, weight: string): number => {
  if (weight.includes('0.5')) return basePrice;
  if (weight.includes('1.5')) return Math.round(basePrice * 2.8);
  if (weight.includes('1')) return Math.round(basePrice * 1.9);
  if (weight.includes('2')) return Math.round(basePrice * 3.6);
  if (weight.includes('3')) return Math.round(basePrice * 5.2);
  if (weight.includes('4')) return Math.round(basePrice * 6.8);
  return basePrice;
};

const recalculateCartTotals = (cart: any) => {
  cart.subtotal = cart.items.reduce((sum: number, item: any) => sum + item.unitPrice * item.quantity, 0);
  cart.tax = 0;
  cart.deliveryFee = 0;
  cart.discount = 0;
  cart.couponCode = '';
  cart.totalAmount = Math.max(0, cart.subtotal);
};

export const getCart = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user?._id;
    const guestId = (req.headers['x-guest-id'] as string) || (req.query.guestId as string);

    let cart;
    if (userId) {
      cart = await Cart.findOne({ userId });
    } else if (guestId) {
      cart = await Cart.findOne({ guestId });
    }

    if (!cart) {
      res.status(200).json({
        success: true,
        cart: {
          items: [],
          subtotal: 0,
          discount: 0,
          deliveryFee: 0,
          tax: 0,
          totalAmount: 0
        }
      });
      return;
    }

    res.status(200).json({ success: true, cart });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error fetching cart' });
  }
};

export const addToCart = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user?._id;
    const guestId = (req.headers['x-guest-id'] as string) || req.body.guestId;

    if (!userId && !guestId) {
      res.status(400).json({ success: false, message: 'Missing user identification or guest session ID.' });
      return;
    }

    const {
      productId,
      productSlug,
      selectedWeight = '0.5 kg',
      selectedFlavour = 'Belgian Chocolate Truffle',
      isEggless = true,
      customMessage = '',
      candlesCount = 0,
      accessories = [],
      quantity = 1
    } = req.body;

    let product = null;
    if (productId && mongoose.Types.ObjectId.isValid(productId)) {
      product = await Product.findById(productId);
    }
    if (!product && productSlug) {
      product = await Product.findOne({ slug: productSlug });
    }
    if (!product || !product.isActive) {
      res.status(404).json({ success: false, message: 'Selected cake is no longer available.' });
      return;
    }

    const resolvedProductId = product._id.toString();

    // Secure price calculation from DB & Eggless menu config
    const excelMatch = EXCEL_SEED_PRODUCTS.find(
      (p) => p.slug === product.slug || p.name.toLowerCase() === String(product.name || '').toLowerCase()
    );
    const weightLower = String(selectedWeight || '').toLowerCase().trim();
    const useEgglessPrice = Boolean(isEggless && excelMatch?.egglessAvailable);
    const weightMap = useEgglessPrice
      ? excelMatch?.egglessWeightPrices
      : excelMatch?.weightPrices || (product as any).weightPrices;
    const mappedWeightPrice = weightMap
      ? weightMap[selectedWeight] ||
        (weightLower.includes('500') || weightLower.includes('0.5')
          ? weightMap['500g'] || weightMap['0.5 kg']
          : weightLower.includes('1 kg') || weightLower === '1kg'
          ? weightMap['1 kg']
          : weightLower.includes('400')
          ? weightMap['400g']
          : weightLower.includes('800')
          ? weightMap['800g']
          : weightLower.includes('piece')
          ? weightMap['1 Piece']
          : undefined)
      : undefined;
    const fallbackBase =
      useEgglessPrice && excelMatch?.egglessBasePrice
        ? excelMatch.egglessBasePrice
        : product.basePrice;
    const calculatedUnitPrice =
      typeof mappedWeightPrice === 'number' && mappedWeightPrice > 0
        ? mappedWeightPrice
        : calculateVariantPrice(fallbackBase, selectedWeight);
    const parsedQty = Math.max(1, Number(quantity));

    let cart = userId ? await Cart.findOne({ userId }) : await Cart.findOne({ guestId });

    if (!cart) {
      cart = new Cart({
        userId: userId || null,
        guestId: guestId || null,
        items: []
      });
    }

    // Check if duplicate item variation exists
    const existingIndex = cart.items.findIndex(
      (item: any) =>
        item.productId.toString() === resolvedProductId &&
        item.selectedWeight === selectedWeight &&
        item.selectedFlavour === selectedFlavour &&
        item.isEggless === isEggless &&
        (item.customMessage || '') === customMessage
    );

    if (existingIndex > -1) {
      cart.items[existingIndex].quantity += parsedQty;
      cart.items[existingIndex].totalPrice = cart.items[existingIndex].quantity * calculatedUnitPrice;
    } else {
      cart.items.push({
        productId: product._id as any,
        productName: product.name,
        productImage: product.images[0] || '',
        productSlug: product.slug,
        selectedWeight,
        selectedFlavour,
        isEggless,
        customMessage,
        candlesCount,
        accessories,
        unitPrice: calculatedUnitPrice,
        quantity: parsedQty,
        totalPrice: calculatedUnitPrice * parsedQty
      });
    }

    recalculateCartTotals(cart);
    await cart.save();

    res.status(200).json({ success: true, message: 'Item added to cart', cart });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error updating cart' });
  }
};

export const updateCartItem = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user?._id;
    const guestId = (req.headers['x-guest-id'] as string) || (req.query.guestId as string);
    const { itemId } = req.params;
    const { quantity } = req.body;

    const cart = userId ? await Cart.findOne({ userId }) : await Cart.findOne({ guestId });
    if (!cart) {
      res.status(404).json({ success: false, message: 'Cart not found' });
      return;
    }

    const item = (cart.items as any).id(itemId);
    if (!item) {
      res.status(404).json({ success: false, message: 'Item not found in cart' });
      return;
    }

    if (quantity <= 0) {
      item.deleteOne();
    } else {
      item.quantity = quantity;
      item.totalPrice = item.quantity * item.unitPrice;
    }

    recalculateCartTotals(cart);
    await cart.save();

    res.status(200).json({ success: true, message: 'Cart updated', cart });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error updating cart item' });
  }
};

export const removeCartItem = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user?._id;
    const guestId = (req.headers['x-guest-id'] as string) || (req.query.guestId as string);
    const { itemId } = req.params;

    const cart = userId ? await Cart.findOne({ userId }) : await Cart.findOne({ guestId });
    if (!cart) {
      res.status(404).json({ success: false, message: 'Cart not found' });
      return;
    }

    (cart.items as any).pull({ _id: itemId });
    recalculateCartTotals(cart);
    await cart.save();

    res.status(200).json({ success: true, message: 'Item removed from cart', cart });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error removing item' });
  }
};

export const applyCoupon = async (_req: AuthenticatedRequest, res: Response): Promise<void> => {
  res.status(400).json({
    success: false,
    message: 'Coupons and promotional offer discounts are disabled.',
  });
};

