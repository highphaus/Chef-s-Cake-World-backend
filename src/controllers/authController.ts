import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import mongoose from 'mongoose';
import { User, UserRole } from '../models/User.js';
import { AuthenticatedRequest } from '../middleware/authMiddleware.js';
import {
  createAndStoreOtp,
  verifyStoredOtp,
  clearStoredOtp,
  sendOtpViaGoogleScript,
  maskEmail,
} from '../services/otpService.js';
import { OtpPurpose } from '../models/OtpVerification.js';

const getJwtSecret = () => process.env.JWT_SECRET || 'chefscakeworld_default_jwt_secret_2026';

const generateToken = (userId: string, role: string): string => {
  const secret = getJwtSecret();
  const expiresIn = process.env.JWT_EXPIRES_IN || '7d';
  return jwt.sign({ id: userId, role }, secret, { expiresIn } as any);
};

const generateOtpVerificationToken = (email: string): string => {
  return jwt.sign({ email: email.toLowerCase().trim(), otpVerified: true, purpose: 'signup' }, getJwtSecret(), {
    expiresIn: '15m',
  } as any);
};

const isValidEmail = (email: string): boolean => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

export const sendOtp = async (req: Request, res: Response): Promise<void> => {
  try {
    const rawPurpose = String(req.body?.purpose || 'signup').toLowerCase().trim();
    const purpose: OtpPurpose =
      rawPurpose === 'login' ? 'login' : rawPurpose === 'reset' ? 'reset' : 'signup';
    const rawIdentifier = String(req.body?.email || req.body?.emailOrPhone || '').trim();
    let targetEmail = rawIdentifier.toLowerCase();
    let recipientName = String(req.body?.name || '').trim();

    if (!rawIdentifier) {
      res.status(400).json({ success: false, message: 'Please enter a valid email address.' });
      return;
    }

    const dbConnected = mongoose.connection.readyState === 1;

    if (purpose === 'login' || purpose === 'reset') {
      if (dbConnected) {
        const user = await User.findOne(
          rawIdentifier.includes('@')
            ? { email: targetEmail }
            : { $or: [{ email: targetEmail }, { phone: rawIdentifier }] }
        );
        if (!user) {
          res.status(404).json({ success: false, message: 'No account found with this email or phone.' });
          return;
        }
        if (!user.isActive) {
          res.status(403).json({ success: false, message: 'Your account is deactivated. Contact store support.' });
          return;
        }
        targetEmail = user.email;
        recipientName = recipientName || user.name;
      }
    } else if (dbConnected) {
      const existing = await User.findOne({ email: targetEmail });
      if (existing) {
        res.status(400).json({ success: false, message: 'An account with this email already exists.' });
        return;
      }
    }

    if (!isValidEmail(targetEmail)) {
      res.status(400).json({ success: false, message: 'Please provide a valid email address to receive your OTP.' });
      return;
    }

    const { otp } = await createAndStoreOtp(targetEmail, purpose);
    await sendOtpViaGoogleScript({
      email: targetEmail,
      otp,
      name: recipientName || undefined,
      purpose,
    });

    res.status(200).json({
      success: true,
      message: `OTP sent to ${maskEmail(targetEmail)}.`,
      email: targetEmail,
      maskedEmail: maskEmail(targetEmail),
      expiresInSeconds: 600,
    });
  } catch (error: any) {
    const msg = error?.message || 'Could not send OTP.';
    const status = /wait \d+s/i.test(msg) ? 429 : 500;
    res.status(status).json({ success: false, message: msg });
  }
};

export const verifyOtp = async (req: Request, res: Response): Promise<void> => {
  try {
    const rawPurpose = String(req.body?.purpose || 'signup').toLowerCase().trim();
    const purpose: OtpPurpose =
      rawPurpose === 'login' ? 'login' : rawPurpose === 'reset' ? 'reset' : 'signup';
    const rawIdentifier = String(req.body?.email || req.body?.emailOrPhone || '').trim();
    const otp = String(req.body?.otp || '').trim();

    if (!rawIdentifier || !/^\d{6}$/.test(otp)) {
      res.status(400).json({ success: false, message: 'Please enter a valid email and 6-digit OTP code.' });
      return;
    }

    let targetEmail = rawIdentifier.toLowerCase();
    const dbConnected = mongoose.connection.readyState === 1;

    if ((purpose === 'login' || purpose === 'reset') && !rawIdentifier.includes('@') && dbConnected) {
      const lookup = await User.findOne({ phone: rawIdentifier });
      if (lookup) targetEmail = lookup.email;
    }

    await verifyStoredOtp(targetEmail, purpose, otp);

    if (purpose === 'login') {
      if (!dbConnected) {
        res.status(503).json({ success: false, message: 'Database unavailable for account login.' });
        return;
      }

      const user = await User.findOne({ email: targetEmail });
      if (!user) {
        res.status(404).json({ success: false, message: 'User not found.' });
        return;
      }
      if (!user.isActive) {
        res.status(403).json({ success: false, message: 'Your account is deactivated. Contact store support.' });
        return;
      }

      await clearStoredOtp(targetEmail, 'login');
      const token = generateToken(user._id.toString(), user.role);

      res.cookie('token', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 7 * 24 * 60 * 60 * 1000,
      });

      res.status(200).json({
        success: true,
        message: 'OTP verified. Login successful.',
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          phone: user.phone,
          role: user.role,
          branchId: user.branchId,
          branchCode: user.branchCode,
          permissions: user.permissions || [],
        },
      });
      return;
    }

    const verificationToken = generateOtpVerificationToken(targetEmail);
    res.status(200).json({
      success: true,
      message: 'Email verified successfully.',
      verificationToken,
    });
  } catch (error: any) {
    const msg = error?.message || 'OTP verification failed.';
    const status = /invalid otp|expired|too many/i.test(msg) ? 400 : 500;
    res.status(status).json({ success: false, message: msg });
  }
};

export const register = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, email, phone, password, otpVerificationToken } = req.body;

    if (!name || !email || !phone || !password) {
      res.status(400).json({ success: false, message: 'Please provide all required fields (name, email, phone, password).' });
      return;
    }

    const cleanEmail = email.toLowerCase().trim();
    if (otpVerificationToken) {
      try {
        const decoded = jwt.verify(String(otpVerificationToken), getJwtSecret()) as any;
        if (!decoded?.otpVerified || decoded?.email !== cleanEmail) {
          res.status(400).json({ success: false, message: 'Invalid OTP verification token for this email.' });
          return;
        }
      } catch {
        res.status(400).json({ success: false, message: 'OTP verification expired. Please verify your email again.' });
        return;
      }
    }

    const existingUser = await User.findOne({
      $or: [{ email: cleanEmail }, { phone: phone.trim() }]
    });

    if (existingUser) {
      res.status(400).json({ success: false, message: 'An account with this email or phone number already exists.' });
      return;
    }

    const user = await User.create({
      name: name.trim(),
      email: cleanEmail,
      phone: phone.trim(),
      password,
      role: UserRole.CUSTOMER
    });

    await clearStoredOtp(cleanEmail, 'signup');

    const token = generateToken(user._id.toString(), user.role);

    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000
    });

    res.status(201).json({
      success: true,
      message: 'Registration successful! Welcome to Chef\'s Cake World.',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role
      }
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error creating account.' });
  }
};

export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const { emailOrPhone, password } = req.body;

    if (!emailOrPhone || !password) {
      res.status(400).json({ success: false, message: 'Please provide email/phone and password.' });
      return;
    }

    const identifier = emailOrPhone.trim();
    const user = await User.findOne({
      $or: [{ email: identifier.toLowerCase() }, { phone: identifier }]
    }).select('+password');

    if (!user) {
      res.status(401).json({ success: false, message: 'Invalid credentials. User not found.' });
      return;
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      res.status(401).json({ success: false, message: 'Invalid credentials. Incorrect password.' });
      return;
    }

    if (!user.isActive) {
      res.status(403).json({ success: false, message: 'Your account is deactivated. Contact store support.' });
      return;
    }

    const token = generateToken(user._id.toString(), user.role);

    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000
    });

    res.status(200).json({
      success: true,
      message: 'Login successful.',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        branchId: user.branchId,
        branchCode: user.branchCode,
        permissions: user.permissions || [],
      }
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Login error.' });
  }
};

export const logout = async (req: Request, res: Response): Promise<void> => {
  res.clearCookie('token');
  res.status(200).json({ success: true, message: 'Logged out successfully.' });
};

export const resetPassword = async (req: Request, res: Response): Promise<void> => {
  try {
    const rawIdentifier = String(req.body?.email || req.body?.emailOrPhone || '').trim();
    const otp = String(req.body?.otp || '').trim();
    const newPassword = String(req.body?.newPassword || '');

    if (!rawIdentifier || !/^\d{6}$/.test(otp)) {
      res.status(400).json({ success: false, message: 'Please enter your email/phone and the 6-digit reset OTP.' });
      return;
    }

    if (newPassword.length < 6) {
      res.status(400).json({ success: false, message: 'New password must be at least 6 characters long.' });
      return;
    }

    if (mongoose.connection.readyState !== 1) {
      res.status(503).json({ success: false, message: 'Database unavailable. Please try again shortly.' });
      return;
    }

    const user = await User.findOne(
      rawIdentifier.includes('@')
        ? { email: rawIdentifier.toLowerCase() }
        : { $or: [{ email: rawIdentifier.toLowerCase() }, { phone: rawIdentifier }] }
    ).select('+password');

    if (!user) {
      res.status(404).json({ success: false, message: 'No account found with this email or phone.' });
      return;
    }

    if (!user.isActive) {
      res.status(403).json({ success: false, message: 'Your account is deactivated. Contact store support.' });
      return;
    }

    await verifyStoredOtp(user.email, 'reset', otp);
    user.password = newPassword;
    await user.save();
    await clearStoredOtp(user.email, 'reset');

    res.status(200).json({
      success: true,
      message: 'Password reset successfully! You can now log in with your new password.',
    });
  } catch (error: any) {
    const msg = error?.message || 'Could not reset password.';
    const status = /invalid otp|expired|too many/i.test(msg) ? 400 : 500;
    res.status(status).json({ success: false, message: msg });
  }
};

export const getMe = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  if (!req.user) {
    res.status(401).json({ success: false, message: 'Not authenticated.' });
    return;
  }

  res.status(200).json({
    success: true,
    user: {
      id: req.user._id,
      name: req.user.name,
      email: req.user.email,
      phone: req.user.phone,
      role: req.user.role,
      branchId: req.user.branchId,
      branchCode: req.user.branchCode,
      permissions: req.user.permissions || []
    }
  });
};

