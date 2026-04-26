const express = require('express');
const router = express.Router();
const messageController = require('../controller/messageController');

// GET /api/messages/recent
// URL parameters: none
// Query parameters: userId, limit (optional)
// Response: JSON with array of recent messages
router.get('/recent', messageController.getRecentMessages);

// POST /api/messages/send
// URL parameters: none
// Query parameters: senderId, receiverId, subject (optional), body (optional)
// Response: JSON with success status
router.post('/send', messageController.sendMessage);

// GET /api/messages/conversation
// URL parameters: none
// Query parameters: userId1, userId2
// Response: JSON with array of messages in conversation
router.get('/conversation', messageController.getConversation);

// PATCH /api/messages/mark-read
// URL parameters: none
// Query parameters: none
// Response: JSON with error (unimplemented)
router.patch('/mark-read', messageController.markAsRead);

// GET /api/messages/unread-count
// URL parameters: none
// Query parameters: none
// Response: JSON with error (unimplemented)
router.get('/unread-count', messageController.getUnreadCount);

// DELETE /api/messages
// URL parameters: none
// Query parameters: messageId
router.delete('/', messageController.deleteMessage);

module.exports = router;
