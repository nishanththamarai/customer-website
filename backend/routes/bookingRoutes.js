const express = require('express');
const Booking = require('../models/Booking');
const { requireAuth, requireAdmin } = require('../middleware/auth');

const router = express.Router();
router.post('/', async (req, res, next) => { try { const { name, email, phone, date, purpose, details } = req.body; if (!name || !email || !date) return res.status(400).json({ message: 'Name, email, and date are required.' }); const booking = await Booking.create({ name, email, phone, date, purpose, details, customer: req.user?._id }); res.status(201).json(booking); } catch (error) { next(error); } });
router.get('/mine', requireAuth, async (req, res, next) => { try { res.json(await Booking.find({ $or: [{ customer: req.user._id }, { email: req.user.email }] }).sort({ date: 1 })); } catch (error) { next(error); } });
router.get('/', requireAuth, requireAdmin, async (req, res, next) => { try { const filter = req.query.status ? { status: req.query.status } : {}; res.json(await Booking.find(filter).populate('customer', 'name email').sort({ date: 1 })); } catch (error) { next(error); } });
router.patch('/:id/status', requireAuth, requireAdmin, async (req, res, next) => { try { const allowed = ['Pending', 'Confirmed', 'Completed', 'Cancelled']; if (!allowed.includes(req.body.status)) return res.status(400).json({ message: 'Invalid booking status.' }); const booking = await Booking.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true, runValidators: true }); if (!booking) return res.status(404).json({ message: 'Booking not found.' }); res.json(booking); } catch (error) { next(error); } });
module.exports = router;
