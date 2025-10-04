const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// Get All Products
router.get('/', async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

// Add Product
router.post('/add', async (req, res) => {
  const { name, quantity, price } = req.body;
  const newProduct = new Product({ name, quantity, price });
  await newProduct.save();
  res.json({ message: 'Product Added' });
});

// Update Product
router.put('/update/:id', async (req, res) => {
  const { id } = req.params;
  const { name, quantity, price } = req.body;
  await Product.findByIdAndUpdate(id, { name, quantity, price });
  res.json({ message: 'Product Updated' });
});

// Delete Product
router.delete('/delete/:id', async (req, res) => {
  const { id } = req.params;
  await Product.findByIdAndDelete(id);
  res.json({ message: 'Product Deleted' });
});

module.exports = router;
