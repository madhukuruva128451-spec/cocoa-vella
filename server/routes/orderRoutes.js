const express = require('express');
const router = express.Router();
const Order = require('../models/Order');

router.post('/', async (req, res) => {
  try {
    const { customerName, customerEmail, totalAmount, items } = req.body;
    
    if (!customerName || !customerEmail || !items || items.length === 0) {
      return res.status(400).json({ message: 'Invalid order data' });
    }

    const order = new Order({
      customerName,
      customerEmail,
      totalAmount,
      items
    });

    const savedOrder = await order.save();
    res.status(201).json(savedOrder);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
});

module.exports = router;
