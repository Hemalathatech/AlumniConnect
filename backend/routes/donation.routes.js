const express = require('express');
const router = express.Router();
const Donation = require('../models/Donation');
const auth = require('../middleware/auth.middleware');
const Razorpay = require('razorpay');
const crypto = require('crypto');

// Initialize Razorpay instance (Ensure keys are in .env)
const razorpayInstance = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID || 'rzp_test_placeholderKeyId',
    key_secret: process.env.RAZORPAY_KEY_SECRET || 'placeholderSecret'
});

// 1. Create a Razorpay Order
router.post('/create-order', auth, async (req, res, next) => {
    try {
        const { amount } = req.body; // Amount should be in INR
        const options = {
            amount: amount * 100, // Razorpay works in smallest currency unit (paise)
            currency: 'INR',
            receipt: `receipt_${Date.now()}`
        };

        const order = await razorpayInstance.orders.create(options);
        res.status(200).json({ success: true, order });
    } catch (error) {
        console.error("Order Creation Error:", error);
        next(error);
    }
});

// 2. Verify Razorpay Payment Details and Save Donation
router.post('/verify', auth, async (req, res, next) => {
    try {
        const { 
            razorpay_order_id, 
            razorpay_payment_id, 
            razorpay_signature, 
            amount, 
            campaign, 
            message, 
            currency 
        } = req.body;

        const body = razorpay_order_id + "|" + razorpay_payment_id;

        const expectedSignature = crypto
            .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET || 'placeholderSecret')
            .update(body.toString())
            .digest('hex');

        const isAuthentic = expectedSignature === razorpay_signature;

        if (isAuthentic) {
            // Save Donation to DB
            const donation = new Donation({
                donor: req.user._id,
                amount,
                campaign,
                message,
                currency: currency || 'INR',
                status: 'completed',
                transactionId: razorpay_payment_id
            });

            await donation.save();

            res.status(201).json({
                success: true,
                data: donation,
                message: 'Payment verified and donation successful!'
            });
        } else {
            res.status(400).json({ success: false, message: 'Invalid payment signature' });
        }
    } catch (error) {
        console.error("Payment Verification Error:", error);
        next(error);
    }
});

// Get all donations (Admin only)
router.get('/all', auth, async (req, res, next) => {
    try {
        // Check if user is admin
        if (req.user.role !== 'admin') {
            return res.status(403).json({ success: false, message: 'Not authorized' });
        }

        const donations = await Donation.find()
            .populate('donor', 'name email')
            .sort({ createdAt: -1 });

        res.json({
            success: true,
            count: donations.length,
            data: donations
        });
    } catch (error) {
        next(error);
    }
});

// Get my donations
router.get('/my-donations', auth, async (req, res, next) => {
    try {
        const donations = await Donation.find({ donor: req.user._id })
            .sort({ createdAt: -1 });

        res.json({
            success: true,
            count: donations.length,
            data: donations
        });
    } catch (error) {
        next(error);
    }
});

// Get total donations amount (Public or Dashboard)
router.get('/total', async (req, res, next) => {
    try {
        const result = await Donation.aggregate([
            { $match: { status: 'completed' } },
            { $group: { _id: null, totalAmount: { $sum: "$amount" } } }
        ]);

        res.json({
            success: true,
            totalAmount: result.length > 0 ? result[0].totalAmount : 0
        });
    } catch (error) {
        next(error);
    }
});

module.exports = router;
