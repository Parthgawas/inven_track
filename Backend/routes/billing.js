const express = require('express');
const router = express.Router();
const Bill = require('../models/Bill');

// Get All Bills
router.get('/', async (req, res) => {
  const bills = await Bill.find();
  res.json(bills);
});

// Create Bill
router.post('/create', async (req, res) => {
  const { customerName, products, totalAmount } = req.body;
  const newBill = new Bill({ customerName, products, totalAmount });
  await newBill.save();
  res.json({ message: 'Bill Created' });
});

module.exports = router;
