import { Router } from 'express';
import {
  register,
  login,
  logout,
  getMe,
  sendOtp,
  verifyOtp,
  resetPassword,
  getSavedAddresses,
  saveUserAddress,
  setDefaultUserAddress,
  deleteUserAddress
} from '../controllers/authController.js';
import { authenticate } from '../middleware/authMiddleware.js';

const router = Router();

router.post('/send-otp', sendOtp);
router.post('/verify-otp', verifyOtp);
router.post('/reset-password', resetPassword);
router.post('/register', register);
router.post('/login', login);
router.post('/logout', logout);
router.get('/me', authenticate, getMe);
router.get('/addresses', authenticate, getSavedAddresses);
router.post('/addresses', authenticate, saveUserAddress);
router.patch('/addresses/:addressId/default', authenticate, setDefaultUserAddress);
router.delete('/addresses/:addressId', authenticate, deleteUserAddress);

export default router;

