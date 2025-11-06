const Message = require('../models/Message');
const User = require('../models/User');

exports.sendMessage = async (req, res, next) => {
  try {
    const { receiver, content, messageType, mediaUrl } = req.body;

    const chatId = Message.generateChatId(req.user._id, receiver);

    const message = await Message.create({
      chatId,
      sender: req.user._id,
      receiver,
      content,
      messageType,
      mediaUrl
    });

    await message.populate('sender', 'name avatar');
    await message.populate('receiver', 'name avatar');

    const io = req.app.get('io');
    io.to(chatId).emit('receive_message', message);

    res.status(201).json({
      success: true,
      message
    });
  } catch (error) {
    next(error);
  }
};

exports.getMessages = async (req, res, next) => {
  try {
    const messages = await Message.find({ chatId: req.params.chatId })
      .populate('sender', 'name avatar')
      .populate('receiver', 'name avatar')
      .sort('createdAt');

    res.json({
      success: true,
      count: messages.length,
      messages
    });
  } catch (error) {
    next(error);
  }
};

exports.getChatList = async (req, res, next) => {
  try {
    const messages = await Message.aggregate([
      {
        $match: {
          $or: [
            { sender: req.user._id },
            { receiver: req.user._id }
          ]
        }
      },
      {
        $sort: { createdAt: -1 }
      },
      {
        $group: {
          _id: '$chatId',
          lastMessage: { $first: '$$ROOT' }
        }
      }
    ]);

    const populatedMessages = await Message.populate(messages, {
      path: 'lastMessage.sender lastMessage.receiver',
      select: 'name avatar'
    });

    res.json({
      success: true,
      chats: populatedMessages
    });
  } catch (error) {
    next(error);
  }
};

exports.markAsRead = async (req, res, next) => {
  try {
    await Message.updateMany(
      {
        chatId: req.params.chatId,
        receiver: req.user._id,
        isRead: false
      },
      {
        isRead: true,
        readAt: new Date()
      }
    );

    res.json({
      success: true,
      message: 'Messages marked as read'
    });
  } catch (error) {
    next(error);
  }
};
