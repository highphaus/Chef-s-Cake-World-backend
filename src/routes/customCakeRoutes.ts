import { Router } from 'express';
import {
  submitCustomCakeRequest,
  getCustomCakeRequests,
  provideQuotation,
  respondToQuotation,
  getPublicCustomCakeByNumber,
  getPublicCustomCakeImage
} from '../controllers/customCakeController.js';
import { authenticate, optionalAuthenticate } from '../middleware/authMiddleware.js';
import { authorizeRoles } from '../middleware/rbacMiddleware.js';
import { UserRole } from '../models/User.js';

const router = Router();

router.post('/', submitCustomCakeRequest);
router.get('/public/:requestNumber', getPublicCustomCakeByNumber);
router.get('/public/:requestNumber/image/:index', getPublicCustomCakeImage);
router.get('/', authenticate, authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.BRANCH_MANAGER), getCustomCakeRequests);
router.post('/:id/quote', authenticate, authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.BRANCH_MANAGER), provideQuotation);
router.post('/:id/respond', optionalAuthenticate, respondToQuotation);

export default router;

