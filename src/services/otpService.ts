import crypto from 'crypto';
import mongoose from 'mongoose';
import { OtpVerification, OtpPurpose } from '../models/OtpVerification.js';

interface MemoryOtpRecord {
  email: string;
  purpose: OtpPurpose;
  otpHash: string;
  attempts: number;
  verified: boolean;
  expiresAt: number;
  createdAt: number;
}

const memoryOtpStore = new Map<string, MemoryOtpRecord>();

const OTP_TTL_MS = 10 * 60 * 1000;
const RESEND_COOLDOWN_MS = 30 * 1000;
const MAX_OTP_ATTEMPTS = 5;

const getKey = (email: string, purpose: OtpPurpose) => `${email.toLowerCase().trim()}::${purpose}`;

const isDbReady = () => mongoose.connection.readyState === 1;

export const resolveGoogleScriptOtpUrl = (): string => {
  const directUrl = (process.env.GOOGLE_SCRIPT_OTP_URL || '').trim();
  if (directUrl) return directUrl;

  const deploymentId = (process.env.GOOGLE_SCRIPT_DEPLOYMENT_ID || '').trim();
  if (deploymentId) {
    return `https://script.google.com/macros/s/${deploymentId}/exec`;
  }

  return '';
};

export const generateOtpCode = (): string => {
  return String(crypto.randomInt(100000, 1000000));
};

const hashOtp = (email: string, purpose: OtpPurpose, otp: string): string => {
  const secret = process.env.JWT_SECRET || 'chefscakeworld_default_jwt_secret_2026';
  return crypto
    .createHmac('sha256', secret)
    .update(`${email.toLowerCase().trim()}:${purpose}:${otp.trim()}`)
    .digest('hex');
};

export const maskEmail = (email: string): string => {
  const [local, domain] = email.split('@');
  if (!local || !domain) return email;
  if (local.length <= 2) return `${local[0] || '*'}***@${domain}`;
  return `${local.slice(0, 2)}${'*'.repeat(Math.min(local.length - 2, 4))}@${domain}`;
};

export const createAndStoreOtp = async (
  rawEmail: string,
  purpose: OtpPurpose
): Promise<{ otp: string; expiresAt: Date }> => {
  const email = rawEmail.toLowerCase().trim();
  const key = getKey(email, purpose);
  const now = Date.now();

  if (isDbReady()) {
    const existing = await OtpVerification.findOne({ email, purpose }).sort({ createdAt: -1 });
    if (existing && now - existing.createdAt.getTime() < RESEND_COOLDOWN_MS && existing.expiresAt.getTime() > now) {
      const waitSecs = Math.ceil((RESEND_COOLDOWN_MS - (now - existing.createdAt.getTime())) / 1000);
      throw new Error(`Please wait ${waitSecs}s before requesting another OTP.`);
    }
    await OtpVerification.deleteMany({ email, purpose });

    const otp = generateOtpCode();
    const expiresAt = new Date(now + OTP_TTL_MS);
    await OtpVerification.create({
      email,
      purpose,
      otpHash: hashOtp(email, purpose, otp),
      attempts: 0,
      verified: false,
      expiresAt,
    });
    return { otp, expiresAt };
  }

  const memExisting = memoryOtpStore.get(key);
  if (memExisting && memExisting.expiresAt > now && now - memExisting.createdAt < RESEND_COOLDOWN_MS) {
    const waitSecs = Math.ceil((RESEND_COOLDOWN_MS - (now - memExisting.createdAt)) / 1000);
    throw new Error(`Please wait ${waitSecs}s before requesting another OTP.`);
  }

  const otp = generateOtpCode();
  const expiresAt = new Date(now + OTP_TTL_MS);
  memoryOtpStore.set(key, {
    email,
    purpose,
    otpHash: hashOtp(email, purpose, otp),
    attempts: 0,
    verified: false,
    expiresAt: expiresAt.getTime(),
    createdAt: now,
  });

  return { otp, expiresAt };
};

export const verifyStoredOtp = async (
  rawEmail: string,
  purpose: OtpPurpose,
  rawOtp: string
): Promise<boolean> => {
  const email = rawEmail.toLowerCase().trim();
  const otp = String(rawOtp || '').trim();
  const key = getKey(email, purpose);
  const now = Date.now();
  const candidateHash = hashOtp(email, purpose, otp);

  if (isDbReady()) {
    const record = await OtpVerification.findOne({ email, purpose }).sort({ createdAt: -1 });
    if (!record || record.expiresAt.getTime() <= now) {
      if (record) await OtpVerification.deleteOne({ _id: record._id });
      throw new Error('OTP expired or not found. Please request a new OTP.');
    }
    if (record.attempts >= MAX_OTP_ATTEMPTS) {
      throw new Error('Too many incorrect OTP attempts. Please request a new OTP.');
    }

    const expectedBuf = Buffer.from(record.otpHash, 'hex');
    const candidateBuf = Buffer.from(candidateHash, 'hex');
    const matches =
      expectedBuf.length === candidateBuf.length && crypto.timingSafeEqual(expectedBuf, candidateBuf);

    if (!matches) {
      record.attempts += 1;
      await record.save();
      throw new Error('Invalid OTP code. Please check your email and try again.');
    }

    record.verified = true;
    await record.save();
    return true;
  }

  const record = memoryOtpStore.get(key);
  if (!record || record.expiresAt <= now) {
    memoryOtpStore.delete(key);
    throw new Error('OTP expired or not found. Please request a new OTP.');
  }
  if (record.attempts >= MAX_OTP_ATTEMPTS) {
    throw new Error('Too many incorrect OTP attempts. Please request a new OTP.');
  }

  const expectedBuf = Buffer.from(record.otpHash, 'hex');
  const candidateBuf = Buffer.from(candidateHash, 'hex');
  const matches =
    expectedBuf.length === candidateBuf.length && crypto.timingSafeEqual(expectedBuf, candidateBuf);

  if (!matches) {
    record.attempts += 1;
    memoryOtpStore.set(key, record);
    throw new Error('Invalid OTP code. Please check your email and try again.');
  }

  record.verified = true;
  memoryOtpStore.set(key, record);
  return true;
};

export const clearStoredOtp = async (rawEmail: string, purpose: OtpPurpose): Promise<void> => {
  const email = rawEmail.toLowerCase().trim();
  const key = getKey(email, purpose);
  memoryOtpStore.delete(key);
  if (isDbReady()) {
    await OtpVerification.deleteMany({ email, purpose });
  }
};

export const sendOtpViaGoogleScript = async (params: {
  email: string;
  otp: string;
  name?: string;
  purpose: OtpPurpose;
}): Promise<void> => {
  const scriptUrl = resolveGoogleScriptOtpUrl();
  if (!scriptUrl) {
    throw new Error('Google Script OTP URL is not configured on the server.');
  }

  const email = params.email.toLowerCase().trim();
  const name = (params.name || 'Customer').trim();
  const actionLabel =
    params.purpose === 'login'
      ? 'Sign In'
      : params.purpose === 'reset'
      ? 'Password Reset'
      : 'Account Verification';
  const subject = `Chef's Cake World - Your ${actionLabel} OTP (${params.otp})`;
  const message = `Hello ${name},\n\nYour One-Time Password (OTP) for ${actionLabel} at Chef's Cake World is: ${params.otp}\n\nThis code is valid for 10 minutes. Do not share it with anyone.\n\nWarm regards,\nChef's Cake World`;

  const payload = {
    email,
    to: email,
    otp: params.otp,
    code: params.otp,
    name,
    purpose: params.purpose,
    subject,
    message,
    body: message,
    brand: "Chef's Cake World",
  };

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20000);

  try {
    let response = await fetch(scriptUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      redirect: 'follow',
      signal: controller.signal,
    });

    // If the Google Apps Script only implements doGet, retry once via query params
    if (response.status === 405 || response.status === 404) {
      const qs = new URLSearchParams({
        email,
        to: email,
        otp: params.otp,
        code: params.otp,
        name,
        subject,
        message,
        purpose: params.purpose,
      });
      response = await fetch(`${scriptUrl}?${qs.toString()}`, {
        method: 'GET',
        redirect: 'follow',
        signal: controller.signal,
      });
    }

    const rawText = await response.text();
    let parsed: any = null;
    try {
      parsed = JSON.parse(rawText);
    } catch {
      // Plain-text OK responses from Apps Script ContentService are valid
    }

    if (!response.ok) {
      throw new Error(
        (parsed && (parsed.message || parsed.error)) ||
          `OTP gateway returned HTTP ${response.status}`
      );
    }

    if (
      parsed &&
      (parsed.success === false ||
        parsed.status === 'error' ||
        parsed.result === 'error' ||
        typeof parsed.error === 'string')
    ) {
      throw new Error(parsed.message || parsed.error || 'Failed to send OTP via Google Script.');
    }

    if (!parsed && /accounts\.google\.com|ServiceLogin|Script function not found:\s*doGet/i.test(rawText)) {
      throw new Error(
        'Google Apps Script Web App rejected the request. Ensure deployment access is set to "Anyone" and doPost/doGet is deployed.'
      );
    }

    // Some Apps Script deployments return an HTML page containing "Script function not found: doPost" with 200 OK
    if (!parsed && /Script function not found:\s*doPost/i.test(rawText)) {
      const qs = new URLSearchParams({
        email,
        to: email,
        otp: params.otp,
        code: params.otp,
        name,
        subject,
        message,
        purpose: params.purpose,
      });
      const getRes = await fetch(`${scriptUrl}?${qs.toString()}`, {
        method: 'GET',
        redirect: 'follow',
        signal: controller.signal,
      });
      if (!getRes.ok) {
        throw new Error(`OTP gateway fallback returned HTTP ${getRes.status}`);
      }
    }
  } finally {
    clearTimeout(timeout);
  }
};
