import { Request, Response } from 'express';
import { CustomCakeRequest, CustomCakeStatus } from '../models/CustomCakeRequest.js';
import { Branch } from '../models/Branch.js';
import { Order, OrderStatus, PaymentMethod, PaymentStatus } from '../models/Order.js';
import { UserRole } from '../models/User.js';
import { AuthenticatedRequest } from '../middleware/authMiddleware.js';
import { generateQuoteResponseToken, verifyQuoteResponseToken } from '../config/security.js';

export const submitCustomCakeRequest = async (req: Request, res: Response): Promise<void> => {
  try {
    const {
      requestNumber: requestedNumber,
      customerName,
      mobile,
      email,
      occasion,
      flavour,
      weight,
      shape,
      theme,
      isEggless = true,
      cakeDesignDescription,
      referenceImages = [],
      deliveryDate,
      deliveryLocation,
      pincode,
      preferredBranchId
    } = req.body;

    if (!customerName || !mobile || !email || !occasion || !cakeDesignDescription || !deliveryDate || !pincode) {
      res.status(400).json({ success: false, message: 'Please fill in all mandatory fields for your custom cake design.' });
      return;
    }

    const cleanedReqNum =
      typeof requestedNumber === 'string' && /^CCW-CUST-[A-Za-z0-9_-]{3,}$/.test(requestedNumber.trim())
        ? requestedNumber.trim()
        : '';
    const existingReq = cleanedReqNum
      ? await CustomCakeRequest.exists({ requestNumber: cleanedReqNum })
      : null;
    const requestNumber =
      cleanedReqNum && !existingReq
        ? cleanedReqNum
        : `CCW-CUST-${Date.now().toString().slice(-6)}`;

    const customRequest = await CustomCakeRequest.create({
      requestNumber,
      customerName,
      mobile,
      email,
      occasion,
      flavour: flavour || 'Custom Flavour',
      weight: weight || '1.5 kg',
      shape: shape || 'Round',
      theme: theme || 'Artisan Custom',
      isEggless,
      cakeDesignDescription,
      referenceImages,
      deliveryDate,
      deliveryLocation,
      pincode,
      preferredBranchId: preferredBranchId || null,
      status: CustomCakeStatus.SUBMITTED
    });

    res.status(201).json({
      success: true,
      message: 'Your custom cake request has been submitted! Our master cake artisan will review and provide a quotation shortly.',
      requestNumber: customRequest.requestNumber,
      responseToken: generateQuoteResponseToken(customRequest.requestNumber),
      customRequest
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error submitting custom cake request' });
  }
};

export const getCustomCakeRequests = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const filter: any = {};
    if (req.query.status) {
      filter.status = req.query.status;
    }
    const rawRequests = await CustomCakeRequest.find(filter)
      .populate('preferredBranchId', 'name city')
      .sort({ createdAt: -1 })
      .limit(100)
      .lean();
    const requests = rawRequests.map((r: any) => ({
      ...r,
      referenceImages: Array.isArray(r.referenceImages)
        ? r.referenceImages.map((src: string, idx: number) =>
            typeof src === 'string' && src.startsWith('data:image/')
              ? `/api-proxy/custom-cakes/public/${encodeURIComponent(r.requestNumber)}/image/${idx}`
              : src
          )
        : [],
    }));
    res.status(200).json({ success: true, requests });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error retrieving custom cake requests' });
  }
};

export const provideQuotation = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { quotationAmount, quotationNotes, adminNotes } = req.body;

    if (!quotationAmount || quotationAmount <= 0) {
      res.status(400).json({ success: false, message: 'Please provide a valid quotation price amount.' });
      return;
    }

    const customRequest = await CustomCakeRequest.findById(id);
    if (!customRequest) {
      res.status(404).json({ success: false, message: 'Custom cake inquiry not found.' });
      return;
    }

    customRequest.quotationAmount = Number(quotationAmount);
    customRequest.quotationNotes = quotationNotes || '';
    if (adminNotes) customRequest.adminNotes = adminNotes;
    customRequest.status = CustomCakeStatus.QUOTED;

    await customRequest.save();

    res.status(200).json({
      success: true,
      message: `Quotation of ₹${quotationAmount} sent to customer.`,
      customRequest
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error providing quotation' });
  }
};

export const respondToQuotation = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { action, responseToken, email, mobile } = req.body || {};

    if (action !== 'ACCEPT' && action !== 'REJECT') {
      res.status(400).json({ success: false, message: 'Invalid action. Must be ACCEPT or REJECT.' });
      return;
    }

    const customRequest = await CustomCakeRequest.findById(id);
    if (!customRequest) {
      res.status(404).json({ success: false, message: 'Request not found' });
      return;
    }

    const headerToken = (req.headers['x-quote-token'] as string) || responseToken;
    const isAdmin = Boolean(
      req.user &&
        [UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.BRANCH_MANAGER].includes(req.user.role)
    );
    const isOwnerUser = Boolean(
      req.user &&
        customRequest.email &&
        req.user.email &&
        customRequest.email.toLowerCase() === req.user.email.toLowerCase()
    );
    const hasValidQuoteToken = verifyQuoteResponseToken(headerToken, customRequest.requestNumber);
    const matchesContactPair = Boolean(
      email &&
        mobile &&
        customRequest.email &&
        customRequest.mobile &&
        String(email).toLowerCase().trim() === customRequest.email.toLowerCase().trim() &&
        String(mobile).replace(/\D/g, '').slice(-10) ===
          customRequest.mobile.replace(/\D/g, '').slice(-10)
    );

    if (!isAdmin && !isOwnerUser && !hasValidQuoteToken && !matchesContactPair) {
      res.status(401).json({
        success: false,
        message: 'Authorization required to respond to this quotation.',
      });
      return;
    }

    if (customRequest.status !== CustomCakeStatus.QUOTED) {
      res.status(400).json({
        success: false,
        message: 'Only inquiries with an active quotation can be responded to.',
      });
      return;
    }

    if (action === 'ACCEPT') {
      customRequest.status = CustomCakeStatus.ACCEPTED;
      await customRequest.save();

      res.status(200).json({
        success: true,
        message: 'Quotation accepted! You can now proceed to finalize this custom cake order.',
        customRequest
      });
    } else {
      customRequest.status = CustomCakeStatus.REJECTED;
      await customRequest.save();

      res.status(200).json({
        success: true,
        message: 'Quotation declined.',
        customRequest
      });
    }
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error responding to quote' });
  }
};

export const getPublicCustomCakeByNumber = async (req: Request, res: Response): Promise<void> => {
  try {
    const { requestNumber } = req.params;
    const doc = await CustomCakeRequest.findOne({ requestNumber: String(requestNumber || '').trim() })
      .select('requestNumber occasion flavour weight shape theme isEggless cakeDesignDescription referenceImages deliveryDate pincode status createdAt')
      .lean();
    if (!doc) {
      res.status(404).json({ success: false, message: 'Custom cake inquiry not found.' });
      return;
    }
    res.set('Cache-Control', 'public, max-age=60');
    res.status(200).json({ success: true, customRequest: doc });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error loading custom cake inquiry' });
  }
};

export const getPublicCustomCakeImage = async (req: Request, res: Response): Promise<void> => {
  try {
    const { requestNumber, index } = req.params;
    const idx = Math.max(0, Number(index) || 0);
    const doc = await CustomCakeRequest.findOne({ requestNumber: String(requestNumber || '').trim() })
      .select('referenceImages')
      .lean();
    const imgSrc = doc?.referenceImages?.[idx];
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
      res.status(404).send('Unsupported image format');
      return;
    }
    const buffer = Buffer.from(match[2], 'base64');
    res.setHeader('Content-Type', match[1]);
    res.setHeader('Cache-Control', 'public, max-age=86400');
    res.send(buffer);
  } catch {
    res.status(500).send('Could not load image');
  }
};

