import React, { useState, useEffect, useRef } from 'react';
import io from 'socket.io-client';
import { MessageSquare, Send, Video, Menu, MoreVertical } from 'lucide-react';
import './App.css';

const SOCKET_URL = 'http://localhost:3001';

const DEMO_USERS = [
  { id: 'user1', name: 'John Davidson', avatar: '👨', lastMessage: 'Hey! How have you be...', time: '03:42', unread: 4, online: true },
  { id: 'user2', name: 'Frank Jackson', avatar: '👨‍💼', lastMessage: 'Let move the meeting t...', time: '03:42', unread: 0, online: true },
  { id: 'user3', name: 'Melissa Naude', avatar: '👩', lastMessage: 'You keen for coffee?', time: '03:42', unread: 0, online: true },
  { id: 'user4', name: 'Erik James', avatar: '👨‍🦱', lastMessage: 'What happened last ni...', time: '03:42', unread: 0, online: true },
  { id: 'user5', name: 'Jeffery Friedman', avatar: '👨‍🦰', lastMessage: 'How was the party yest...', time: '03:42', unread: 0, online: false }
];

function App() {
  const [socket, setSocket] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [selectedChat, setSelectedChat] = useState(null);
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showLogin, setShowLogin] = useState(true);
  const [userName, setUserName] = useState('');
  const messagesEndRef = useRef(null);
  const typingTimeoutRef = useRef(null);

  useEffect(() => {
    const newSocket = io(SOCKET_URL);
    setSocket(newSocket);

    return () => newSocket.close();
  }, []);

  useEffect(() => {
    if (!socket) return;

    socket.on('users:update', (updatedUsers) => {
      const otherUsers = updatedUsers.filter(u => u.id !== socket.id);
      setUsers(otherUsers);
    });

    socket.on('messages:history', (history) => {
      setMessages(history);
    });

    socket.on('message:received', (message) => {
      setMessages(prev => [...prev, message]);
    });

    socket.on('typing:start', ({ userId, userName }) => {
      if (selectedChat && userId === selectedChat.id) {
        setIsTyping(true);
      }
    });

    socket.on('typing:stop', ({ userId }) => {
      if (selectedChat && userId === selectedChat.id) {
        setIsTyping(false);
      }
    });

    return () => {
      socket.off('users:update');
      socket.off('messages:history');
      socket.off('message:received');
      socket.off('typing:start');
      socket.off('typing:stop');
    };
  }, [socket, selectedChat]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleLogin = (e) => {
    e.preventDefault();
    if (!userName.trim() || !socket) return;

    const avatars = ['👨', '👩', '👨‍💼', '👩‍💼', '👨‍🦱', '👩‍🦱', '👨‍🦰', '👩‍🦰'];
    const randomAvatar = avatars[Math.floor(Math.random() * avatars.length)];

    const user = {
      name: userName.trim(),
      avatar: randomAvatar
    };

    socket.emit('user:join', user);
    setCurrentUser({ ...user, id: socket.id });
    setShowLogin(false);
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputMessage.trim() || !selectedChat || !socket) return;

    socket.emit('message:send', {
      recipientId: selectedChat.id,
      text: inputMessage.trim()
    });

    setInputMessage('');
    
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }
    socket.emit('typing:stop', { recipientId: selectedChat.id });
  };

  const handleTyping = (e) => {
    setInputMessage(e.target.value);

    if (!selectedChat || !socket) return;

    socket.emit('typing:start', { recipientId: selectedChat.id });

    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }

    typingTimeoutRef.current = setTimeout(() => {
      socket.emit('typing:stop', { recipientId: selectedChat.id });
    }, 1000);
  };

  const getChatMessages = () => {
    if (!selectedChat || !currentUser) return [];
    
    return messages.filter(msg => 
      (msg.senderId === currentUser.id && msg.recipientId === selectedChat.id) ||
      (msg.senderId === selectedChat.id && msg.recipientId === currentUser.id)
    );
  };

  const getTimeAgo = (timestamp) => {
    const now = new Date();
    const msgTime = new Date(timestamp);
    const diffMs = now - msgTime;
    const diffMins = Math.floor(diffMs / 60000);
    
    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins} min ago`;
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
    return msgTime.toLocaleDateString();
  };

  if (showLogin) {
    return (
      <div className="login-container">
        <div className="login-box">
          <div className="login-icon">
            <MessageSquare size={48} />
          </div>
          <h1>Simple Chat</h1>
          <p>Enter your name to start chatting</p>
          <form onSubmit={handleLogin}>
            <input
              type="text"
              placeholder="Your name..."
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              autoFocus
            />
            <button type="submit">Join Chat</button>
          </form>
        </div>
      </div>
    );
  }

  const displayUsers = users.length > 0 ? users : DEMO_USERS;
  const chatMessages = getChatMessages();

  return (
    <div className="app-container">
      <div className="chat-wrapper">
        <div className="sidebar">
          <div className="sidebar-header">
            <div className="sidebar-title">
              <MessageSquare size={20} />
              <span>Simple Chat</span>
            </div>
            <button className="icon-btn">
              <Menu size={20} />
            </button>
          </div>

          <div className="recent-chats-header">
            <div className="recent-title">
              <span className="clock-icon">🕐</span>
              <span>RECENT CHATS</span>
              <span className="chat-count">{displayUsers.length}</span>
            </div>
            <button className="expand-btn">▼</button>
          </div>

          <div className="chat-list">
            {displayUsers.map(user => (
              <div
                key={user.id}
                className={`chat-item ${selectedChat?.id === user.id ? 'active' : ''}`}
                onClick={() => setSelectedChat(user)}
              >
                <div className="chat-avatar">
                  <span>{user.avatar}</span>
                  {user.online && <span className="online-indicator"></span>}
                </div>
                <div className="chat-info">
                  <div className="chat-name">{user.name}</div>
                  <div className="chat-preview">{user.lastMessage}</div>
                </div>
                <div className="chat-meta">
                  <div className="chat-time">{user.time}</div>
                  {user.unread > 0 && (
                    <div className="unread-badge">{user.unread}</div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="sidebar-footer">
            <MoreVertical size={20} />
          </div>
        </div>

        <div className="chat-area">
          {selectedChat ? (
            <>
              <div className="chat-header">
                <div className="chat-header-info">
                  <span>To: </span>
                  <span className="recipient-name">{selectedChat.name}</span>
                </div>
                <button className="icon-btn">
                  <Video size={20} />
                </button>
              </div>

              <div className="messages-container">
                <div className="date-divider">
                  <span>TODAY</span>
                </div>

                {chatMessages.map((msg, index) => {
                  const isOwnMessage = msg.senderId === currentUser?.id;
                  return (
                    <div
                      key={msg.id || index}
                      className={`message ${isOwnMessage ? 'own-message' : 'other-message'}`}
                    >
                      <div className="message-content">
                        <div className="message-bubble">
                          {msg.text}
                        </div>
                        <div className="message-time">{getTimeAgo(msg.timestamp)}</div>
                      </div>
                      <div className="message-avatar">
                        <span>{isOwnMessage ? currentUser.avatar : selectedChat.avatar}</span>
                      </div>
                    </div>
                  );
                })}

                {isTyping && (
                  <div className="typing-indicator">
                    <span className="dots">
                      <span>•</span>
                      <span>•</span>
                      <span>•</span>
                    </span>
                    <span className="typing-text">Typing...</span>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              <div className="message-input-container">
                <form onSubmit={handleSendMessage} className="message-form">
                  <button type="button" className="attach-btn">+</button>
                  <input
                    type="text"
                    placeholder="Type something..."
                    value={inputMessage}
                    onChange={handleTyping}
                  />
                  <button type="submit" className="send-btn">
                    Send
                  </button>
                </form>
              </div>
            </>
          ) : (
            <div className="no-chat-selected">
              <MessageSquare size={64} />
              <h2>Select a chat to start messaging</h2>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
