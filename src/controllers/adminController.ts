import { Response } from 'express';
import { Order, OrderStatus, PaymentMethod, PaymentStatus } from '../models/Order.js';
import { OrderAttempt } from '../models/OrderAttempt.js';
import { Product } from '../models/Product.js';
import { User, UserRole } from '../models/User.js';
import { Branch } from '../models/Branch.js';
import { Settings } from '../models/Settings.js';
import { AuditLog } from '../models/AuditLog.js';
import { AuthenticatedRequest } from '../middleware/authMiddleware.js';

export const getDashboardOverview = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const [
      statusSummary,
      todayOrders,
      revenueByBranch,
      totalProducts,
      totalCustomers,
      branches,
      recentOrders,
      recentAttempts,
      bestSellers
    ] = await Promise.all([
      Order.aggregate([{ $group: { _id: '$orderStatus', count: { $sum: 1 } } }]),
      Order.countDocuments({ createdAt: { $gte: today } }),
      Order.aggregate([
        {
          $match: {
            $or: [
              { paymentStatus: PaymentStatus.PAID },
              { paymentMethod: PaymentMethod.WHATSAPP, orderStatus: { $ne: OrderStatus.CANCELLED } }
            ]
          }
        },
        { $group: { _id: '$branch.branchId', revenue: { $sum: '$totalAmount' }, orderCount: { $sum: 1 } } }
      ]),
      Product.countDocuments({ isActive: true }),
      User.countDocuments({ role: UserRole.CUSTOMER }),
      Branch.find({ isActive: true }).select('name branchCode city').lean(),
      Order.find().select('-timeline -__v').sort({ createdAt: -1 }).limit(50).lean(),
      OrderAttempt.find().sort({ createdAt: -1 }).limit(50).lean(),
      Product.find({ isActive: true }).select('name slug basePrice images averageRating reviewCount').sort({ averageRating: -1, reviewCount: -1 }).limit(5).lean()
    ]);

    const statusCounts: Record<string, number> = {};
    let totalOrders = 0;
    for (const row of statusSummary) {
      statusCounts[row._id] = row.count;
      totalOrders += row.count;
    }

    const pendingOrders = statusCounts[OrderStatus.PENDING] || 0;
    const confirmedOrders = statusCounts[OrderStatus.CONFIRMED] || 0;
    const preparingOrders = statusCounts[OrderStatus.PREPARING] || 0;
    const deliveredOrders = statusCounts[OrderStatus.DELIVERED] || 0;
    const cancelledOrders = statusCounts[OrderStatus.CANCELLED] || 0;

    const revenueMap = new Map(revenueByBranch.map((r) => [String(r._id).toUpperCase(), r]));
    const totalRevenue = revenueByBranch.reduce((sum, r) => sum + (r.revenue || 0), 0);
    const branchPerformance = branches.map((b) => {
      const stats =
        revenueMap.get(b._id.toString().toUpperCase()) ||
        revenueMap.get(String(b.branchCode || '').toUpperCase());
      const rev = stats?.revenue || 0;
      return {
        name: b.name,
        revenue: rev,
        orderCount: stats?.orderCount || 0
      };
    });

    const safeRecentOrders = recentOrders.map((ord: any) => {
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

    res.set('Cache-Control', 'private, no-store');
    res.status(200).json({
      success: true,
      stats: {
        totalOrders,
        todayOrders,
        pendingOrders,
        confirmedOrders,
        preparingOrders,
        deliveredOrders,
        cancelledOrders,
        totalRevenue,
        totalProducts,
        totalCustomers
      },
      branchPerformance,
      recentOrders: safeRecentOrders,
      recentAttempts,
      bestSellers
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error compiling dashboard overview' });
  }
};

export const getCustomers = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const limit = Math.min(200, Math.max(1, Number(req.query.limit) || 100));
    const customers = await User.find({ role: UserRole.CUSTOMER })
      .select('-password -__v')
      .sort({ createdAt: -1 })
      .limit(limit)
      .lean();
    res.status(200).json({ success: true, customers });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error fetching customers' });
  }
};

const isCustomCakeEffectiveVisible = (settings: {
  customCakeEnabled?: boolean;
  customCakeSchedule?: {
    enabled?: boolean;
    seasonName?: string;
    hiddenFrom?: string;
    hiddenUntil?: string;
  };
} | null): boolean => {
  if (!settings) return true;
  if (settings.customCakeEnabled === false) return false;
  const sched = settings.customCakeSchedule;
  if (!sched?.enabled || !sched.hiddenUntil) return true;

  const untilMs = new Date(`${sched.hiddenUntil}T23:59:59.999+05:30`).getTime();
  if (Number.isNaN(untilMs)) return true;

  const fromMs = sched.hiddenFrom
    ? new Date(`${sched.hiddenFrom}T00:00:00+05:30`).getTime()
    : 0;
  if (Number.isNaN(fromMs) || fromMs > untilMs) return true;

  const nowMs = Date.now();
  return !(nowMs >= fromMs && nowMs <= untilMs);
};

export const getPublicSiteSettings = async (_req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const settings = await Settings.findOne()
      .select('customCakeEnabled customCakeSchedule')
      .lean();
    const schedule = {
      enabled: Boolean(settings?.customCakeSchedule?.enabled),
      seasonName: settings?.customCakeSchedule?.seasonName || '',
      hiddenFrom: settings?.customCakeSchedule?.hiddenFrom || '',
      hiddenUntil: settings?.customCakeSchedule?.hiddenUntil || '',
    };
    const customCakeEnabled = settings?.customCakeEnabled !== false;
    res.set('Cache-Control', 'no-store');
    res.status(200).json({
      success: true,
      customCakeEnabled,
      customCakeSchedule: schedule,
      effectiveCustomCakeVisible: isCustomCakeEffectiveVisible({
        customCakeEnabled,
        customCakeSchedule: schedule,
      }),
    });
  } catch {
    res.status(200).json({
      success: true,
      customCakeEnabled: true,
      customCakeSchedule: { enabled: false, seasonName: '', hiddenFrom: '', hiddenUntil: '' },
      effectiveCustomCakeVisible: true,
    });
  }
};

export const getStoreSettings = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    let settings = await Settings.findOne();
    if (!settings) {
      settings = await Settings.create({});
    }
    res.status(200).json({ success: true, settings });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error fetching store settings' });
  }
};

export const updateStoreSettings = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    let settings = await Settings.findOne();
    if (!settings) {
      settings = await Settings.create(req.body);
    } else {
      settings = await Settings.findByIdAndUpdate(settings._id, req.body, { new: true });
    }
    res.status(200).json({ success: true, message: 'Settings updated successfully', settings });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error updating settings' });
  }
};

export const getAuditLogs = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const logs = await AuditLog.find().sort({ createdAt: -1 }).limit(100);
    res.status(200).json({ success: true, logs });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error retrieving audit logs' });
  }
};

const DEFAULT_ROLE_PERMISSIONS: Record<string, string[]> = {
  [UserRole.SUPER_ADMIN]: [
    'manage_orders',
    'delete_orders',
    'manage_products',
    'manage_branches',
    'manage_custom_cakes',
    'assign_store_admins',
    'manage_settings',
  ],
  [UserRole.ADMIN]: [
    'manage_orders',
    'delete_orders',
    'manage_products',
    'manage_branches',
    'manage_custom_cakes',
    'assign_store_admins',
  ],
  [UserRole.BRANCH_MANAGER]: [
    'manage_orders',
    'delete_orders',
    'manage_products',
    'manage_branches',
    'manage_custom_cakes',
  ],
  [UserRole.BRANCH_STAFF]: ['manage_orders'],
  [UserRole.DELIVERY_STAFF]: ['manage_orders'],
};

const ALLOWED_MANAGED_ROLES = [
  UserRole.ADMIN,
  UserRole.BRANCH_MANAGER,
  UserRole.BRANCH_STAFF,
  UserRole.DELIVERY_STAFF,
];

export const getStoreAdmins = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const admins = await User.find({
      role: {
        $in: [
          UserRole.SUPER_ADMIN,
          UserRole.ADMIN,
          UserRole.BRANCH_MANAGER,
          UserRole.BRANCH_STAFF,
          UserRole.DELIVERY_STAFF,
        ]
      }
    })
      .select('-password')
      .populate('branchId', 'name branchCode city')
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, storeAdmins: admins });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error fetching store admins' });
  }
};

export const createStoreAdmin = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const {
      name,
      email,
      phone,
      password,
      branchCode,
      role = UserRole.BRANCH_MANAGER,
      permissions,
      isActive = true,
    } = req.body;

    if (!name || !email || !phone) {
      res.status(400).json({
        success: false,
        message: 'Name, email, and phone number are required.'
      });
      return;
    }

    const requestedRole = ALLOWED_MANAGED_ROLES.includes(role)
      ? (role as UserRole)
      : UserRole.BRANCH_MANAGER;

    if (requestedRole === UserRole.ADMIN && req.user?.role !== UserRole.SUPER_ADMIN) {
      res.status(403).json({
        success: false,
        message: 'Only Super Admin can assign Central Admin accounts.'
      });
      return;
    }

    if (
      (requestedRole === UserRole.BRANCH_MANAGER || requestedRole === UserRole.BRANCH_STAFF) &&
      !String(branchCode || '').trim()
    ) {
      res.status(400).json({
        success: false,
        message: 'Assigned branch code is required for Store Manager and Branch Staff roles.'
      });
      return;
    }

    const cleanCode = branchCode ? String(branchCode).toUpperCase().trim() : '';
    const branchDoc = cleanCode ? await Branch.findOne({ branchCode: cleanCode }) : null;
    const cleanEmail = String(email).toLowerCase().trim();
    const cleanPhone = String(phone).trim();
    const resolvedPermissions = Array.isArray(permissions)
      ? permissions.map((p: any) => String(p))
      : DEFAULT_ROLE_PERMISSIONS[requestedRole] || [];

    const existing = await User.findOne({
      $or: [{ email: cleanEmail }, { phone: cleanPhone }]
    }).select('+password');

    if (existing) {
      if (existing.role === UserRole.SUPER_ADMIN && req.user?._id?.toString() !== existing._id.toString()) {
        res.status(403).json({
          success: false,
          message: 'Cannot overwrite another Super Admin account.'
        });
        return;
      }

      // Allow Super Admin (and authorized admins for non-admin roles) to promote/reassign an existing account
      existing.name = String(name).trim();
      existing.email = cleanEmail;
      existing.phone = cleanPhone;
      existing.role = requestedRole;
      existing.branchId = branchDoc?._id || undefined;
      existing.branchCode = cleanCode || undefined;
      existing.permissions = resolvedPermissions;
      existing.isActive = Boolean(isActive);
      if (password && String(password).trim().length >= 6) {
        existing.password = String(password).trim();
      }
      await existing.save();

      const promoted = await User.findById(existing._id).select('-password').populate('branchId', 'name branchCode city');
      res.status(200).json({
        success: true,
        message: `Assigned existing account to ${requestedRole} successfully.`,
        storeAdmin: promoted
      });
      return;
    }

    if (!password || String(password).trim().length < 6) {
      res.status(400).json({
        success: false,
        message: 'A password of at least 6 characters is required for new admin accounts.'
      });
      return;
    }

    const storeAdmin = await User.create({
      name: String(name).trim(),
      email: cleanEmail,
      phone: cleanPhone,
      password: String(password).trim(),
      role: requestedRole,
      branchId: branchDoc?._id,
      branchCode: cleanCode || undefined,
      permissions: resolvedPermissions,
      isActive: Boolean(isActive)
    });

    const sanitized = await User.findById(storeAdmin._id).select('-password').populate('branchId', 'name branchCode city');
    res.status(201).json({ success: true, message: 'Admin / Store Manager assigned successfully.', storeAdmin: sanitized });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message || 'Error assigning store admin' });
  }
};

export const updateStoreAdmin = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { name, email, phone, password, branchCode, role, permissions, isActive } = req.body;

    const user = await User.findById(id).select('+password');
    if (!user) {
      res.status(404).json({ success: false, message: 'Admin / Store Manager account not found' });
      return;
    }

    if (user.role === UserRole.SUPER_ADMIN && req.user?.role !== UserRole.SUPER_ADMIN) {
      res.status(403).json({ success: false, message: 'Only Super Admin can modify a Super Admin account.' });
      return;
    }

    if (role === UserRole.ADMIN && req.user?.role !== UserRole.SUPER_ADMIN) {
      res.status(403).json({ success: false, message: 'Only Super Admin can assign Central Admin role.' });
      return;
    }

    if (name !== undefined) user.name = String(name).trim();
    if (email !== undefined) user.email = String(email).toLowerCase().trim();
    if (phone !== undefined) user.phone = String(phone).trim();
    if (isActive !== undefined && user.role !== UserRole.SUPER_ADMIN) user.isActive = Boolean(isActive);
    if (role && user.role !== UserRole.SUPER_ADMIN && ALLOWED_MANAGED_ROLES.includes(role)) {
      user.role = role;
    }
    if (Array.isArray(permissions)) {
      user.permissions = permissions.map((p: any) => String(p));
    }
    if (branchCode !== undefined) {
      const cleanCode = String(branchCode || '').toUpperCase().trim();
      if (cleanCode) {
        const branchDoc = await Branch.findOne({ branchCode: cleanCode });
        user.branchCode = cleanCode;
        user.branchId = branchDoc?._id || undefined;
      } else {
        user.branchCode = undefined;
        user.branchId = undefined;
      }
    }
    if (password && String(password).trim().length >= 6) {
      user.password = String(password).trim();
    }

    await user.save();
    const sanitized = await User.findById(user._id).select('-password').populate('branchId', 'name branchCode city');
    res.status(200).json({ success: true, message: 'Assignment updated successfully.', storeAdmin: sanitized });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message || 'Error updating store admin' });
  }
};

export const deleteStoreAdmin = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const target = await User.findById(id);
    if (!target) {
      res.status(404).json({ success: false, message: 'Admin account not found' });
      return;
    }
    if (target.role === UserRole.SUPER_ADMIN) {
      res.status(403).json({ success: false, message: 'Super Admin account cannot be removed.' });
      return;
    }
    if (target.role === UserRole.ADMIN && req.user?.role !== UserRole.SUPER_ADMIN) {
      res.status(403).json({ success: false, message: 'Only Super Admin can remove a Central Admin account.' });
      return;
    }

    await User.findByIdAndDelete(id);
    res.status(200).json({ success: true, message: 'Admin / Store Manager unassigned and removed.' });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error removing store admin' });
  }
};

