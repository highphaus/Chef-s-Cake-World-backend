import { Router } from 'express';
import {
  createOrder,
  getMyOrders,
  getOrderById,
  updateOrderStatus,
  updateOrderAdmin,
  deleteOrderAdmin,
  deleteWhatsAppAttemptAdmin,
  getBranchOrders,
  getAllOrdersAdmin,
  recordWhatsAppAttempt,
  getWhatsAppAttempts,
  getOrderItemImage
} from '../controllers/orderController.js';
import { authenticate, optionalAuthenticate } from '../middleware/authMiddleware.js';
import { authorizeRoles } from '../middleware/rbacMiddleware.js';
import { UserRole } from '../models/User.js';

const router = Router();

router.post('/', optionalAuthenticate, createOrder);
router.post('/whatsapp-attempt', optionalAuthenticate, recordWhatsAppAttempt);
router.get('/my-orders', authenticate, getMyOrders);
router.get(
  '/admin/all',
  authenticate,
  authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.BRANCH_MANAGER),
  getAllOrdersAdmin
);
router.get(
  '/whatsapp-attempts',
  authenticate,
  authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.BRANCH_MANAGER),
  getWhatsAppAttempts
);
router.delete(
  '/whatsapp-attempt/:id',
  authenticate,
  authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.BRANCH_MANAGER),
  deleteWhatsAppAttemptAdmin
);
router.get(
  '/branch/:branchCode',
  authenticate,
  authorizeRoles(
    UserRole.SUPER_ADMIN,
    UserRole.ADMIN,
    UserRole.BRANCH_MANAGER,
    UserRole.BRANCH_STAFF
  ),
  getBranchOrders
);
router.get('/:id/item-image/:index', getOrderItemImage);
router.get('/:id', optionalAuthenticate, getOrderById);
router.put(
  '/:id',
  authenticate,
  authorizeRoles(
    UserRole.SUPER_ADMIN,
    UserRole.ADMIN,
    UserRole.BRANCH_MANAGER,
    UserRole.BRANCH_STAFF
  ),
  updateOrderAdmin
);
router.delete(
  '/:id',
  authenticate,
  authorizeRoles(
    UserRole.SUPER_ADMIN,
    UserRole.ADMIN,
    UserRole.BRANCH_MANAGER
  ),
  deleteOrderAdmin
);
router.patch(
  '/:id/status',
  authenticate,
  authorizeRoles(
    UserRole.SUPER_ADMIN,
    UserRole.ADMIN,
    UserRole.BRANCH_MANAGER,
    UserRole.BRANCH_STAFF,
    UserRole.DELIVERY_STAFF
  ),
  updateOrderStatus
);

export default router;

