import { Routes, Route } from 'react-router-dom';
import Chatpage from '../components/Chatpage.jsx';

import ChatRoom from '../components/ChatRoom.jsx';  

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<ChatRoom/>} />
      <Route path="/chat" element={<Chatpage />} />
      <Route path="*" element={<h1>404 page not found</h1>} />
      
    </Routes>
  );
}

export default AppRoutes;
