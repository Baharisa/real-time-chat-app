import React, { useState, useEffect } from 'react';
import io from 'socket.io-client';

// Connect to the backend server
const socket = io('http://localhost:3001');

function App() {
  const [message, setMessage] = useState('');
  const [messageList, setMessageList] = useState([]);

  const sendMessage = () => {
    if (message.trim() !== '') {
      socket.emit('send_message', { message });
      setMessage(''); // Clear input after sending
    }
  };

  useEffect(() => {
    // Listen for messages from the server
    socket.on('receive_message', (data) => {
      setMessageList((list) => [...list, data.message]);
    });

    // Clean up the event listener when component unmounts
    return () => socket.off('receive_message');
  }, []);

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Real-Time Chat</h1>
      <div style={{ border: '1px solid #ccc', padding: '10px', height: '300px', overflowY: 'scroll' }}>
        {messageList.map((msg, index) => (
          <p key={index}>{msg}</p>
        ))}
      </div>
      <div style={{ marginTop: '10px' }}>
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyPress={(e) => {
            if (e.key === 'Enter') {
              sendMessage();
            }
          }}
          placeholder="Type your message..."
          style={{ width: '80%', padding: '8px' }}
        />
        <button onClick={sendMessage} style={{ padding: '8px 16px', marginLeft: '10px' }}>
          Send
        </button>
      </div>
    </div>
  );
}

export default App;
