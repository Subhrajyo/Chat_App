import React from 'react'
import { Routes, Route } from 'react-router-dom'
import App from '../App'
import ChatPage from '../components/ChatPage'

const NotFound = () => <h1>4004 Not Found</h1>

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/chat" element={<ChatPage/>} />
      <Route path="*" element={<NotFound />} /> {/* Catch-all route */}
    </Routes>
  )
}

export default AppRoutes