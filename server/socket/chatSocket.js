const Message = require('../models/Message');
const Chat = require('../models/Chat');

module.exports = function (io) {
  io.on('connection', (socket) => {
    console.log('User connected to chat:', socket.id);

    // Join a specific chat room
    socket.on('joinChat', (chatId) => {
      socket.join(chatId);
      console.log(`User joined chat: ${chatId}`);
    });

    // Handle new message
    socket.on('sendMessage', async (data) => {
      try {
        const { chatId, senderId, text } = data;

        // Save message to database
        const message = await Message.create({
          chatId,
          senderId,
          text,
        });

        // Update last message in Chat
        await Chat.findByIdAndUpdate(chatId, { lastMessage: message._id });

        // Emit message to everyone in the room
        io.to(chatId).emit('newMessage', message);
      } catch (error) {
        console.error('Socket error sending message:', error);
      }
    });

    socket.on('disconnect', () => {
      console.log('User disconnected from chat:', socket.id);
    });
  });
};
