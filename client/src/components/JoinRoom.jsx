import React, { useState } from 'react';

function JoinRoom({ onJoin }) {
  const [username, setUsername] = useState('');
  const [room, setRoom] = useState('');

  const handleJoin = () => {
    onJoin(username, room);
  };

  return (
    <div className="flex flex-col gap-4 p-8 bg-gray-800 rounded-lg shadow-xl w-full max-w-md">
      <input
        type="text"
        placeholder="Your Name..."
        className="p-3 rounded-md bg-gray-700 text-white border border-gray-600 focus:ring-2 focus:ring-blue-500 focus:outline-none"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <input
        type="text"
        placeholder="Room ID..."
        className="p-3 rounded-md bg-gray-700 text-white border border-gray-600 focus:ring-2 focus:ring-blue-500 focus:outline-none"
        value={room}
        onChange={(e) => setRoom(e.target.value)}
      />
      <button
        className="p-3 rounded-md bg-blue-600 hover:bg-blue-700 text-white font-semibold transition duration-200"
        onClick={handleJoin}
      >
        Join Room
      </button>
    </div>
  );
}

export default JoinRoom;
