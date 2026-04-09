import React, { useState, useEffect, useRef } from 'react';
import { io } from 'socket.io-client';
import JoinRoom from './components/JoinRoom';
import ChatRoom from './components/ChatRoom';

const socket = io('http://localhost:3001'); // Connect to your Socket.IO server

function App() {
  const [username, setUsername] = useState('');
  const [room, setRoom] = useState('');
  const [isJoined, setIsJoined] = useState(false);
  const [messages, setMessages] = useState([]);
  const [usersInRoom, setUsersInRoom] = useState(0);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    socket.on('receive_message', (message) => {
      setMessages((prevMessages) => [...prevMessages, message]);
    });

    socket.on('update_users_in_room', (count) => {
      setUsersInRoom(count);
    });

    // Clean up on unmount
    return () => {
      socket.off('receive_message');
      socket.off('update_users_in_room');
    };
  }, []);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  const joinRoom = (name, roomName) => {
    if (name && roomName) {
      setUsername(name);
      setRoom(roomName);
      socket.emit('join_room', { username: name, room: roomName });
      setIsJoined(true);
    }
  };

  const sendMessage = (messageContent) => {
    if (socket && messageContent && username && room) {
      const messageData = {
        room: room,
        author: username,
        message: messageContent,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      socket.emit('send_message', messageData);
      setMessages((prevMessages) => [...prevMessages, messageData]); // Add own message to UI immediately
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 p-4">
      <h1 className="text-4xl font-bold text-blue-400 mb-8">Real-time Chat Sphere</h1>
      {!isJoined ? (
        <JoinRoom onJoin={joinRoom} />
      ) : (
        <ChatRoom
          username={username}
          room={room}
          messages={messages}
          onSendMessage={sendMessage}
          usersInRoom={usersInRoom}
          messagesEndRef={messagesEndRef}
        />
      )}
    </div>
  );
}

export default App;
