import { Router } from 'express';
import { PaymentController } from '../controllers/PaymentController.js';

const router = Router();

// Only expose safe public payment config; demo OTP & demo simulation routes are disabled
router.get('/config', PaymentController.getPaymentConfig);

export default router;
