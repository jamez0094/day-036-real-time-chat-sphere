import React, { useState } from 'react';

function ChatRoom({ username, room, messages, onSendMessage, usersInRoom, messagesEndRef }) {
  const [currentMessage, setCurrentMessage] = useState('');

  const handleSendMessage = () => {
    if (currentMessage.trim() !== '') {
      onSendMessage(currentMessage);
      setCurrentMessage('');
    }
  };

  const handleKeyPress = (event) => {
    if (event.key === 'Enter') {
      handleSendMessage();
    }
  };

  return (
    <div className="flex flex-col bg-gray-800 rounded-lg shadow-xl w-full max-w-2xl h-[calc(100vh-160px)]">
      <div className="p-4 border-b border-gray-700 flex justify-between items-center">
        <h2 className="text-xl font-bold text-blue-300">Room: {room}</h2>
        <span className="text-sm text-gray-400">Users: {usersInRoom}</span>
      </div>

      <div className="flex-1 p-4 overflow-y-auto custom-scrollbar">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`flex mb-3 ${msg.author === username ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`rounded-lg p-3 max-w-[70%] ${msg.author === username
                  ? 'bg-blue-600 text-white' : 'bg-gray-700 text-gray-100'}
              `}
            >
              <div className="font-bold text-sm mb-1">
                {msg.author === username ? 'You' : msg.author}
              </div>
              <div className="text-base">{msg.message}</div>
              <div className="text-xs text-right mt-1 opacity-75">{msg.time}</div>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 border-t border-gray-700 flex gap-2">
        <input
          type="text"
          placeholder="Type a message..."
          className="flex-1 p-3 rounded-md bg-gray-700 text-white border border-gray-600 focus:ring-2 focus:ring-blue-500 focus:outline-none"
          value={currentMessage}
          onChange={(e) => setCurrentMessage(e.target.value)}
          onKeyPress={handleKeyPress}
        />
        <button
          className="p-3 rounded-md bg-blue-600 hover:bg-blue-700 text-white font-semibold transition duration-200"
          onClick={handleSendMessage}
        >
          Send
        </button>
      </div>
    </div>
  );
}

export default ChatRoom;
