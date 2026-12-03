const express = require('express');
const User = require('../models/User');
const { requireAuth, requireAdmin } = require('../middleware/auth');

const router = express.Router();
router.get('/me', requireAuth, (req, res) => res.json(req.user));

router.patch('/me', requireAuth, async (req, res, next) => {
  try {
    const allowed = (({ name, phone, address }) => ({ name, phone, address }))(req.body);
    const user = await User.findByIdAndUpdate(req.user._id, allowed, { new: true, runValidators: true }).select('-password');
    res.json(user);
  } catch (error) {
    next(error);
  }
});

router.get('/', requireAuth, requireAdmin, async (req, res, next) => {
  try {
    let search = {};
    if (req.query.search) {
      const escaped = req.query.search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      search = { $or: [{ name: new RegExp(escaped, 'i') }, { email: new RegExp(escaped, 'i') }] };
    }
    res.json(await User.find({ ...search, role: 'customer' }).select('-password').sort({ createdAt: -1 }));
  } catch (error) {
    next(error);
  }
});

module.exports = router;
