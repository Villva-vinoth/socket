import { Route, Routes } from 'react-router-dom';
import './App.css'
import "antd/dist/reset.css";
import { SplashPage } from './components/SpashPage';
import ProtectedRoute from './ProtectedRoutes';
import { JoinRoomPage } from './components/joinRoom';
import { ChatPage } from './components/ChatPage';

function App() {

  return (
    <>
    <Routes>
      <Route path="/" element={<SplashPage />} />  
      <Route path="/join" element={<ProtectedRoute> <JoinRoomPage /></ProtectedRoute>} />
      <Route path="/chat/:roomId" element={<ProtectedRoute> <ChatPage /></ProtectedRoute>} />
    </Routes> 
    </>
  )
}

export default App
