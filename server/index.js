const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const path = require('path');

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173", // Allow client to connect
    methods: ["GET", "POST"],
  },
});

app.use(cors());

// Store active users and rooms
const activeRooms = {}; // { roomName: { socketId: username, ... }, ... }

io.on('connection', (socket) => {
  console.log(`User Connected: ${socket.id}`);

  socket.on('join_room', (data) => {
    const { username, room } = data;
    socket.join(room);

    // Add user to the room's active users list
    if (!activeRooms[room]) {
      activeRooms[room] = {};
    }
    activeRooms[room][socket.id] = username;
    
    // Emit update to all in the room about user count
    const usersCount = Object.keys(activeRooms[room]).length;
    io.to(room).emit('update_users_in_room', usersCount);

    console.log(`User ${username} with ID ${socket.id} joined room: ${room}`);
    // Optionally, send a welcome message to the user joining
    socket.emit('receive_message', {
      room: room,
      author: 'Admin',
      message: `Welcome to room ${room}, ${username}! There are ${usersCount} users here.`, 
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });
    // Notify others in the room
    socket.to(room).emit('receive_message', {
      room: room,
      author: 'Admin',
      message: `${username} has joined the chat.`, 
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });
  });

  socket.on('send_message', (data) => {
    socket.to(data.room).emit('receive_message', data);
  });

  socket.on('disconnect', () => {
    console.log('User Disconnected', socket.id);
    // Find which room the user was in and remove them
    for (const roomName in activeRooms) {
      if (activeRooms[roomName][socket.id]) {
        const username = activeRooms[roomName][socket.id];
        delete activeRooms[roomName][socket.id];

        // Update user count for the room
        const usersCount = Object.keys(activeRooms[roomName]).length;
        io.to(roomName).emit('update_users_in_room', usersCount);
        
        // Notify others that the user left
        socket.to(roomName).emit('receive_message', {
          room: roomName,
          author: 'Admin',
          message: `${username} has left the chat.`, 
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        });
        break;
      }
    }
  });
});

// Serve static files from the React app in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../client/dist')));

  app.get('*', (req, res) => {
    res.sendFile(path.resolve(__dirname, '../client/dist', 'index.html'));
  });
}

const PORT = process.env.PORT || 3001;

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  if (process.env.NODE_ENV === 'production') {
    console.log('Serving client production build.');
  }
});
