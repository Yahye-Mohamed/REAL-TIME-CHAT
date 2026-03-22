const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"]
  }
});

app.use(cors());
app.use(express.json());

const users = new Map();
const messages = new Map();
const typingUsers = new Map();

io.on('connection', (socket) => {
  console.log('New client connected:', socket.id);

  socket.on('user:join', (userData) => {
    users.set(socket.id, {
      id: socket.id,
      name: userData.name,
      avatar: userData.avatar,
      online: true
    });
    
    io.emit('users:update', Array.from(users.values()));
    
    const allMessages = Array.from(messages.values()).flat();
    socket.emit('messages:history', allMessages);
  });

  socket.on('message:send', (messageData) => {
    const user = users.get(socket.id);
    if (!user) return;

    const message = {
      id: Date.now() + Math.random(),
      senderId: socket.id,
      senderName: user.name,
      senderAvatar: user.avatar,
      recipientId: messageData.recipientId,
      text: messageData.text,
      timestamp: new Date().toISOString()
    };

    const chatKey = [socket.id, messageData.recipientId].sort().join('-');
    if (!messages.has(chatKey)) {
      messages.set(chatKey, []);
    }
    messages.get(chatKey).push(message);

    io.to(socket.id).emit('message:received', message);
    io.to(messageData.recipientId).emit('message:received', message);

    if (typingUsers.has(socket.id)) {
      typingUsers.delete(socket.id);
      io.to(messageData.recipientId).emit('typing:stop', { userId: socket.id });
    }
  });

  socket.on('typing:start', (data) => {
    typingUsers.set(socket.id, data.recipientId);
    io.to(data.recipientId).emit('typing:start', { 
      userId: socket.id,
      userName: users.get(socket.id)?.name 
    });
  });

  socket.on('typing:stop', (data) => {
    typingUsers.delete(socket.id);
    io.to(data.recipientId).emit('typing:stop', { userId: socket.id });
  });

  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
    users.delete(socket.id);
    typingUsers.delete(socket.id);
    io.emit('users:update', Array.from(users.values()));
  });
});

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
