const mongoose = require('mongoose');

const BillSchema = new mongoose.Schema({
  customerName: { type: String, required: true },
  products: [{
    name: String,
    quantity: Number,
    price: Number
  }],
  totalAmount: { type: Number, required: true },
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Bill', BillSchema);
