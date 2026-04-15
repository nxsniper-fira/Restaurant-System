import express from 'express';
import { getQRCode } from '../controllers/qrController.js';
import { verifyJWT } from '../middlewares/auth.js';
const router = express.Router();

// Optionally, only admin can generate qr
router.get('/:tableId', verifyJWT, getQRCode);

export default router;