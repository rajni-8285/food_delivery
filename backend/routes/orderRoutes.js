const express = require("express");

const {
    createPaymentOrder,
    verifyPayment,
    getMyOrders,
    getMyOrderById,
    getAllOrders,
    updateOrderStatus,
} = require("../controllers/orderController");

const protect = require("../middleware/authMiddleware");
const adminOnly = require("../middleware/adminMiddleware");

const router = express.Router();

router.post(
    "/create-payment-order",
    protect,
    createPaymentOrder
);

router.post(
    "/verify-payment",
    protect,
    verifyPayment
);

router.get(
    "/my-orders",
    protect,
    getMyOrders
);

router.get(
    "/my-orders/:id",
    protect,
    getMyOrderById
);

router.get(
    "/admin/all",
    protect,
    adminOnly,
    getAllOrders
);

router.patch(
    "/admin/:id/status",
    protect,
    adminOnly,
    updateOrderStatus
);

module.exports = router;