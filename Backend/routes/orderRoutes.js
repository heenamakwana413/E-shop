const express = require("express");
const router = express.Router();

const razorpayInstance = require("../middleware/razorpay");
const crypto = require("crypto");
const dotenv = require("dotenv");

const Cart = require("../model/Cart");
const Order = require("../model/Order");
const verifyToken = require("../middleware/verifyToken");

dotenv.config();

// ======================================
// CREATE ORDER
// ======================================

router.post("/create-order", verifyToken, async (req, res) => {
  try {
    // Get logged-in user ID
    const userId = req.userData.userId;

    // Get cart items
    const cartitem = await Cart.find({ userId }).populate("productId");

    // Check cart empty
    if (!cartitem.length) {
      return res.status(400).json({
        success: false,
        message: "Cart is empty",
      });
    }

    // Check product availability
    if (cartitem.some((item) => !item.productId)) {
      return res.status(400).json({
        success: false,
        message: "Some products are unavailable",
      });
    }

    // Get product details
    const products = cartitem.map((item) => ({
      productId: item.productId._id,
      quantity: item.quantity,
      price: Number(item.productId.productPrice),
    }));

    // Calculate total amount
    const amount = products.reduce(
      (total, item) => total + item.price * item.quantity,
      0,
    );

    // Razorpay amount in paise
    const options = {
      amount: Math.round(amount * 100),
      currency: "INR",
      receipt: `receipt_${Date.now()}`,
    };

    // Create order in Razorpay
    const razorpayOrder = await razorpayInstance.orders.create(options);

    // Send response to frontend
    res.status(200).json({
      success: true,
      message: "Razorpay order created successfully",
      order: razorpayOrder,
      products,
      amount,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Error creating Razorpay order",
    });
  }
});

// ======================================
// VERIFY PAYMENT AND SAVE ORDER
// ======================================

router.post("/verify-payment", verifyToken, async (req, res) => {
  try {
    // Get payment details
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } =
      req.body;

    // Get logged-in user
    const userId = req.userData.userId;

    // Generate signature body
    const body = razorpay_order_id + "|" + razorpay_payment_id;

    // Generate expected signature
    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(body)
      .digest("hex");

    // Compare signatures
    const signatureBuffer = Buffer.from(expectedSignature, "hex");
    const receivedBuffer = Buffer.from(razorpay_signature || "", "hex");

    if (
      signatureBuffer.length !== receivedBuffer.length ||
      !crypto.timingSafeEqual(signatureBuffer, receivedBuffer)
    ) {
      return res.status(400).json({
        success: false,
        message: "Payment verification failed",
      });
    }

    // Fetch payment details from Razorpay
    const payment = await razorpayInstance.payments.fetch(razorpay_payment_id);

    // Check payment belongs to this order
    if (
      payment.order_id !== razorpay_order_id ||
      payment.status !== "captured"
    ) {
      return res.status(400).json({
        success: false,
        message: "Payment is not captured",
      });
    }

    // Check payment amount
    const razorpayOrder =
      await razorpayInstance.orders.fetch(razorpay_order_id);
    console.log("Payment Status:", payment.status);
    console.log("Payment Amount:", payment.amount);
    console.log("Order Amount:", razorpayOrder.amount);

    if (
      payment.amount !== razorpayOrder.amount ||
      payment.currency !== razorpayOrder.currency
    ) {
      return res.status(400).json({
        success: false,
        message: "Payment amount mismatch",
      });
    }

    // Check duplicate order
    const existingOrder = await Order.findOne({
      orderId: razorpay_order_id,
    });

    if (existingOrder) {
      return res.status(200).json({
        success: true,
        message: "Order already saved",
        order: existingOrder,
      });
    }

    // Get current user's cart again
    const cartitem = await Cart.find({ userId }).populate("productId");

    if (!cartitem.length || cartitem.some((item) => !item.productId)) {
      return res.status(400).json({
        success: false,
        message: "Cart is empty or products unavailable",
      });
    }

    // Get latest product details
    const products = cartitem.map((item) => ({
      productId: item.productId._id,
      quantity: item.quantity,
      price: Number(item.productId.productPrice),
    }));

    // Calculate total again
    const amount = products.reduce(
      (total, item) => total + item.price * item.quantity,
      0,
    );

    // Verify server-side cart amount
    if (Math.round(amount * 100) !== payment.amount) {
      return res.status(400).json({
        success: false,
        message: "Cart amount does not match payment",
      });
    }

    // SAVE ORDER AFTER PAYMENT SUCCESS
    const newOrder = await Order.create({
      userId,
      products,
      amount,
      paymentId: razorpay_payment_id,
      orderId: razorpay_order_id,
      paymentStatus: "Success",
      orderStatus: "Processing",
    });

    // Clear cart after order saved
    await Cart.deleteMany({ userId });

    // Send response
    res.status(200).json({
      success: true,
      message: "Payment successful and order placed",
      order: newOrder,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Payment verification error",
    });
  }
});

module.exports = router;
