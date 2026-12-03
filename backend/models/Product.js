const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 120 },
  slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
  category: { type: String, enum: ['Boys', 'Girls'], required: true, index: true },
  type: { type: String, required: true, trim: true },
  price: { type: Number, required: true, min: 0 },
  originalPrice: { type: Number, min: 0 },
  rating: { type: Number, default: 4.8, min: 1, max: 5 },
  reviewsCount: { type: Number, default: 120, min: 0 },
  badge: { type: String, trim: true, default: 'Best Seller' },
  description: { type: String, required: true, trim: true, maxlength: 2000 },
  image: { type: String, trim: true },
  sizes: [{ type: String, trim: true }],
  stock: { type: Number, default: 20, min: 0 },
  active: { type: Boolean, default: true, index: true },
  expiresAt: { type: Date, index: true }
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
