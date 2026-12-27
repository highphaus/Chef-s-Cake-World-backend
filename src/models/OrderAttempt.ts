import mongoose, { Document, Schema } from 'mongoose';

export type WhatsAppAttemptStatus =
  | 'SENT_TO_WHATSAPP'
  | 'LOGIN_REQUIRED'
  | 'INCOMPLETE_FORM';

export interface IOrderAttemptDocument extends Document {
  attemptRef: string;
  status: WhatsAppAttemptStatus;
  reason?: string;
  source: 'CHECKOUT' | 'CUSTOM_CAKE';
  customer: {
    userId?: mongoose.Types.ObjectId;
    name: string;
    email: string;
    phone: string;
  };
  branch: {
    branchCode: string;
    branchName: string;
    phone: string;
  };
  pincode: string;
  deliveryType: 'DELIVERY' | 'PICKUP';
  items: {
    productName: string;
    selectedWeight: string;
    selectedFlavour: string;
    isEggless: boolean;
    unitPrice: number;
    quantity: number;
    totalPrice: number;
  }[];
  totalAmount: number;
  orderNumber?: string;
  whatsappUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}

const orderAttemptSchema = new Schema<IOrderAttemptDocument>(
  {
    attemptRef: { type: String, required: true, unique: true, index: true },
    status: {
      type: String,
      enum: ['SENT_TO_WHATSAPP', 'LOGIN_REQUIRED', 'INCOMPLETE_FORM'],
      default: 'SENT_TO_WHATSAPP',
      index: true,
    },
    reason: { type: String, default: '' },
    source: {
      type: String,
      enum: ['CHECKOUT', 'CUSTOM_CAKE'],
      default: 'CHECKOUT',
    },
    customer: {
      userId: { type: Schema.Types.ObjectId, ref: 'User', default: null },
      name: { type: String, default: 'Guest Customer' },
      email: { type: String, default: '' },
      phone: { type: String, default: '' },
    },
    branch: {
      branchCode: { type: String, default: '' },
      branchName: { type: String, default: "Chef's Cake World" },
      phone: { type: String, default: '' },
    },
    pincode: { type: String, default: '' },
    deliveryType: { type: String, enum: ['DELIVERY', 'PICKUP'], default: 'DELIVERY' },
    items: [
      {
        productName: { type: String, default: 'Cake' },
        selectedWeight: { type: String, default: '' },
        selectedFlavour: { type: String, default: '' },
        isEggless: { type: Boolean, default: false },
        unitPrice: { type: Number, default: 0 },
        quantity: { type: Number, default: 1 },
        totalPrice: { type: Number, default: 0 },
      },
    ],
    totalAmount: { type: Number, default: 0 },
    orderNumber: { type: String, default: '' },
    whatsappUrl: { type: String, default: '' },
  },
  { timestamps: true }
);

orderAttemptSchema.index({ createdAt: -1 });

export const OrderAttempt = mongoose.model<IOrderAttemptDocument>(
  'OrderAttempt',
  orderAttemptSchema
);
