# Real-Time Chat Application

A modern, fully functional real-time chat application built with React, Node.js, Express, and Socket.IO.

## Features

✅ **Real-time messaging** - Instant message delivery using WebSockets
✅ **User presence** - See who's online/offline
✅ **Typing indicators** - Know when someone is typing
✅ **Modern UI** - Beautiful dark theme interface
✅ **Multiple users** - Chat with multiple users simultaneously
✅ **Message history** - View past conversations
✅ **Responsive design** - Works on desktop and mobile

## Tech Stack

### Frontend
- React 18
- Socket.IO Client
- Lucide React (icons)
- CSS3 with modern animations

### Backend
- Node.js
- Express
- Socket.IO
- CORS enabled

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Step 1: Install Server Dependencies

```bash
cd server
npm install
```

### Step 2: Install Client Dependencies

```bash
cd client
npm install
```

### Step 3: Start the Server

```bash
cd server
npm start
```

The server will start on `http://localhost:3001`

### Step 4: Start the Client

Open a new terminal window:

```bash
cd client
npm start
```

The client will start on `http://localhost:3000`

## Usage

1. Open `http://localhost:3000` in your browser
2. Enter your name to join the chat
3. Open another browser window/tab (or use incognito mode) to simulate multiple users
4. Enter a different name for the second user
5. Select a user from the sidebar to start chatting
6. Send messages and see them appear in real-time!

## Testing Multiple Users

To test the chat functionality:

1. Open the app in multiple browser windows/tabs
2. Use different names for each window
3. Each user will appear in the sidebar of other users
4. Click on a user to start a conversation
5. Messages will appear instantly in both windows

## Project Structure

```
REALTIMECHATAPP/
├── client/                 # React frontend
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── App.js         # Main React component
│   │   ├── App.css        # Styles
│   │   ├── index.js       # React entry point
│   │   └── index.css      # Global styles
│   └── package.json
├── server/                 # Node.js backend
│   ├── server.js          # Express + Socket.IO server
│   └── package.json
└── README.md
```

## Socket.IO Events

### Client → Server
- `user:join` - User joins the chat
- `message:send` - Send a message
- `typing:start` - User starts typing
- `typing:stop` - User stops typing

### Server → Client
- `users:update` - Updated list of online users
- `messages:history` - Message history on join
- `message:received` - New message received
- `typing:start` - Someone is typing
- `typing:stop` - Someone stopped typing

## Customization

### Change Server Port
Edit `server/server.js`:
```javascript
const PORT = process.env.PORT || 3001;
```

### Change Socket URL
Edit `client/src/App.js`:
```javascript
const SOCKET_URL = 'http://localhost:3001';
```

### Modify Theme Colors
Edit `client/src/App.css` and `client/src/index.css`

## Troubleshooting

### Port Already in Use
If port 3000 or 3001 is already in use:
- Change the server port in `server/server.js`
- Update the `SOCKET_URL` in `client/src/App.js`
- Or kill the process using the port

### Connection Issues
- Make sure the server is running before starting the client
- Check that CORS is properly configured
- Verify the Socket URL matches your server address

### Messages Not Appearing
- Check browser console for errors
- Ensure both users are connected
- Verify Socket.IO connection in Network tab

## Development

### Run Server in Development Mode
```bash
cd server
npm run dev
```

This uses nodemon for auto-restart on file changes.

## Future Enhancements

- [ ] User authentication
- [ ] Message persistence (database)
- [ ] File/image sharing
- [ ] Group chats
- [ ] Message reactions
- [ ] Read receipts
- [ ] User profiles
- [ ] Dark/Light theme toggle

## License

MIT License - feel free to use this project for learning or personal use!

## Support

If you encounter any issues, please check:
1. Node.js version is compatible
2. All dependencies are installed
3. Both server and client are running
4. Ports are not blocked by firewall

---

**Enjoy chatting! 💬**
