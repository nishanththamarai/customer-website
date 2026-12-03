const express = require('express');
const mongoose = require('mongoose');
const Product = require('../models/Product');
const { requireAuth, requireAdmin } = require('../middleware/auth');

const router = express.Router();
const slugify = (value) => value.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

router.get('/', async (req, res, next) => {
  try {
    const filter = { active: true };
    if (req.query.category) filter.category = req.query.category;
    if (req.query.type) filter.type = req.query.type;
    const products = await Product.find(filter).sort({ createdAt: -1 });
    res.json(products);
  } catch (error) {
    next(error);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const isObjectId = mongoose.isValidObjectId(req.params.id);
    const query = isObjectId
      ? { $or: [{ _id: req.params.id }, { slug: req.params.id }], active: true }
      : { slug: req.params.id, active: true };
    const product = await Product.findOne(query);
    if (!product) return res.status(404).json({ message: 'Product not found.' });
    res.json(product);
  } catch (error) {
    next(error);
  }
});

router.post('/', requireAuth, requireAdmin, async (req, res, next) => {
  try {
    const baseSlug = req.body.slug || slugify(req.body.name || '') || 'product';
    let slug = baseSlug;
    if (await Product.exists({ slug })) {
      slug = `${baseSlug}-${Date.now().toString(36)}`;
    }
    const data = { ...req.body, slug };
    const product = await Product.create(data);
    res.status(201).json(product);
  } catch (error) {
    next(error);
  }
});

router.patch('/:id', requireAuth, requireAdmin, async (req, res, next) => {
  try {
    const isObjectId = mongoose.isValidObjectId(req.params.id);
    const query = isObjectId ? { _id: req.params.id } : { slug: req.params.id };
    const product = await Product.findOneAndUpdate(query, req.body, { new: true, runValidators: true });
    if (!product) return res.status(404).json({ message: 'Product not found.' });
    res.json(product);
  } catch (error) {
    next(error);
  }
});

router.delete('/:id', requireAuth, requireAdmin, async (req, res, next) => {
  try {
    const isObjectId = mongoose.isValidObjectId(req.params.id);
    const query = isObjectId ? { _id: req.params.id } : { slug: req.params.id };
    const product = await Product.findOneAndUpdate(query, { active: false }, { new: true });
    if (!product) return res.status(404).json({ message: 'Product not found.' });
    res.json({ message: 'Product archived.', product });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
