import mongoose, { Document, Schema } from 'mongoose';

export type OtpPurpose = 'signup' | 'login' | 'reset';

export interface IOtpVerificationDocument extends Document {
  email: string;
  purpose: OtpPurpose;
  otpHash: string;
  attempts: number;
  verified: boolean;
  expiresAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

const otpVerificationSchema = new Schema<IOtpVerificationDocument>(
  {
    email: { type: String, required: true, lowercase: true, trim: true, index: true },
    purpose: { type: String, enum: ['signup', 'login', 'reset'], required: true, default: 'signup' },
    otpHash: { type: String, required: true },
    attempts: { type: Number, default: 0 },
    verified: { type: Boolean, default: false },
    expiresAt: { type: Date, required: true, index: { expires: 0 } },
  },
  { timestamps: true }
);

otpVerificationSchema.index({ email: 1, purpose: 1 });

export const OtpVerification = mongoose.model<IOtpVerificationDocument>(
  'OtpVerification',
  otpVerificationSchema
);
