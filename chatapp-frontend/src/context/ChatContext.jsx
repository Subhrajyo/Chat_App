import React, { createContext, useContext, useState } from 'react';

const ChatContext = createContext();

export const ChatProvider = ({ children }) => {
  const [roomId, setRoomId] = useState('');
  const [userName, setUserName] = useState('');
  const [currentUser, setCurrentUser] = useState('');
  const [connected, setConnected] = useState(false);

  return (
    <ChatContext.Provider value={{
      roomId, setRoomId,
      userName, setUserName,
      currentUser, setCurrentUser,
      connected, setConnected
    }}>
      {children}
    </ChatContext.Provider>
  );
};

export const useChatContext = () => useContext(ChatContext);