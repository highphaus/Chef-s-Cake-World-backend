import mongoose, { Document, Schema } from 'mongoose';
import bcrypt from 'bcryptjs';

export enum UserRole {
  SUPER_ADMIN = 'SUPER_ADMIN',
  ADMIN = 'ADMIN',
  BRANCH_MANAGER = 'BRANCH_MANAGER',
  BRANCH_STAFF = 'BRANCH_STAFF',
  DELIVERY_STAFF = 'DELIVERY_STAFF',
  CUSTOMER = 'CUSTOMER'
}

export const ADMIN_PERMISSION_KEYS = [
  'manage_orders',
  'delete_orders',
  'manage_products',
  'manage_branches',
  'manage_custom_cakes',
  'assign_store_admins',
  'manage_settings',
] as const;

export interface ISavedAddress {
  _id?: mongoose.Types.ObjectId;
  label?: string;
  fullName: string;
  phone: string;
  house: string;
  street: string;
  area?: string;
  city?: string;
  state?: string;
  pincode: string;
  landmark?: string;
  isDefault: boolean;
}

export interface IUserDocument extends Document {
  name: string;
  email: string;
  phone: string;
  password?: string;
  role: UserRole;
  branchId?: mongoose.Types.ObjectId;
  branchCode?: string;
  permissions?: string[];
  isActive: boolean;
  savedAddresses: ISavedAddress[];
  addresses?: mongoose.Types.ObjectId[];
  comparePassword(enteredPassword: string): Promise<boolean>;
  createdAt: Date;
  updatedAt: Date;
}

const savedAddressSchema = new Schema<ISavedAddress>(
  {
    label: { type: String, trim: true, default: 'Home' },
    fullName: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    house: { type: String, required: true, trim: true },
    street: { type: String, required: true, trim: true },
    area: { type: String, trim: true, default: '' },
    city: { type: String, trim: true, default: '' },
    state: { type: String, trim: true, default: 'Kerala' },
    pincode: { type: String, required: true, trim: true },
    landmark: { type: String, trim: true, default: '' },
    isDefault: { type: Boolean, default: false },
  },
  { _id: true }
);

const userSchema = new Schema<IUserDocument>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    phone: { type: String, required: true, unique: true, trim: true },
    password: { type: String, required: true, select: false },
    role: {
      type: String,
      enum: Object.values(UserRole),
      default: UserRole.CUSTOMER,
      index: true
    },
    branchId: { type: Schema.Types.ObjectId, ref: 'Branch', default: null },
    branchCode: { type: String, uppercase: true, trim: true, default: null },
    permissions: { type: [String], default: [] },
    isActive: { type: Boolean, default: true },
    savedAddresses: { type: [savedAddressSchema], default: [] }
  },
  { timestamps: true }
);

userSchema.pre('save', async function () {
  if (!this.isModified('password') || !this.password) return;
  const salt = await bcrypt.genSalt(12);
  this.password = await bcrypt.hash(this.password, salt);
});

userSchema.methods.comparePassword = async function (enteredPassword: string): Promise<boolean> {
  if (!this.password) return false;
  return bcrypt.compare(enteredPassword, this.password);
};

export const User = mongoose.model<IUserDocument>('User', userSchema);

