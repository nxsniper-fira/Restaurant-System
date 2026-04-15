import express from 'express';
import {
  placeOrder, getOrders, updateOrderStatus, getOrderAnalytics
} from '../controllers/orderController.js';
import { verifyJWT } from '../middlewares/auth.js';
const router = express.Router();

router.post('/', (req, res, next) => {
  // Pass io to controller via req
  req.io = req.app.get('io');
  placeOrder(req, res, next);
});

router.get('/', verifyJWT, getOrders);
router.put('/:id/status', verifyJWT, (req, res, next) => {
  req.io = req.app.get('io');
  updateOrderStatus(req, res, next);
});
router.get('/analytics', verifyJWT, getOrderAnalytics);

export default router;