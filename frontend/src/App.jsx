import React from 'react'
import "./App.css";
import { BrowserRouter } from 'react-router-dom';
import ChatRoom from './components/ChatRoom';
import Chatpage from './components/Chatpage';
import AppRoutes from "./configs/AppRoutes.jsx";
import Attachfile from 'react-icons/md';

function App () {
  const [count, setCount] = useState(0);
  return (
    <div>
      <ChatRoom/>
    
    </div>
  )
}

export default App
