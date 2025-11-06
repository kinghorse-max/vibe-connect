const express = require('express');
const router = express.Router();
const {
  sendMessage,
  getMessages,
  getChatList,
  markAsRead
} = require('../controllers/messageController');
const { protect } = require('../middleware/auth');

router.post('/', protect, sendMessage);
router.get('/chats', protect, getChatList);
router.get('/:chatId', protect, getMessages);
router.put('/:chatId/read', protect, markAsRead);

module.exports = router;
