const express = require('express');
const Message = require('../models/Message');
const { requireAuth, requireAdmin } = require('../middleware/auth');

const router = express.Router();
router.get('/:conversationId', requireAuth, async (req, res, next) => { try { const messages = await Message.find({ conversationId: req.params.conversationId }).sort({ createdAt: 1 }); res.json(messages); } catch (error) { next(error); } });
router.post('/', requireAuth, async (req, res, next) => { try { const { conversationId, text, customerName } = req.body; if (!conversationId || !text?.trim()) return res.status(400).json({ message: 'Conversation ID and message text are required.' }); const message = await Message.create({ conversationId, text: text.trim(), customerName, sender: req.user._id, senderRole: req.user.role }); res.status(201).json(message); } catch (error) { next(error); } });
router.patch('/:conversationId/read', requireAuth, requireAdmin, async (req, res, next) => { try { await Message.updateMany({ conversationId: req.params.conversationId, senderRole: 'customer' }, { read: true }); res.json({ message: 'Conversation marked as read.' }); } catch (error) { next(error); } });
module.exports = router;
