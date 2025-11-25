import React from 'react'
import { useState } from 'react';
import toast from 'react-hot-toast';
import {createRoom, joinChatApi} from '../services/roomservice.js';
import { useNavigate } from 'react-router';
import  useChatContext  from "../context/ChatContext";


const ChatRoom = () => {

  const [details, setDetails] = useState({
    username: "",
    roomId: ""
  });

  const {roomId, username, setRoomId, setCurrentUser ,connected,setConnected}=useChatContext();
  const navigate= useNavigate();
  function handleFormChange(event) {
  setDetails({
    ...details,
    [event.target.name]: event.target.value
  })
  }
function validation() {
  if (details.username === "" || details.roomId === "") {
    toast.error("Please fill all the fields");
    return false;
  }
  return true;
}

async function JoinRoom() {
  if (validation()) {
   
    try {
      const room=await joinChatApi(details.roomId)
      toast.success('joined')
      setCurrentUser(details.username)
      setRoomId(room.roomId)
      setConnected(true)
      navigate('/chat')
    }catch (error){
      if(error.status==400){
        toast.error(error.response.data)
      }else{
      toast.error('error in join room')
       }
       console.log(error)
    }
  }
}

async function CreateRoom() {
  if (validation()) {
    console.log(details);
    try {
    const response=await createRoom(details.roomId);
    console.log(response);
      toast.success("Room created successfully");
      setCurrentUser(details.username)
      setRoomId(response.roomId)
      setConnected(true)
      navigate("/chat")

    } catch (error) {
      console.log(error);
      if(error.response?.status === 400){
        toast.error("room already exists");
      }else
      toast("invallid");
  }
}}
return (
    <div className=" min-h-screen flex items-center justify-center h-screen ">
    <div className=" p-8 bg-white dark:bg-gray-700 rounded-lg w-full max-w-md rounded">
        <h1 className="text-2xl font-semibold  text-center">Join Room / Create Room</h1>
        <div>
   <label className="block mt-4 text-sm font-medium">Your Name
    </label>
        <input 
        name="username" 
        onChange={handleFormChange} 
        value={details.username}
        type="text" 
        placeholder="Enter Username" className="w-full px-4 py-2 mt-4 border rounded focus:outline-none focus:ring-2 focus:ring-blue-600 bg-white text-black border rounded px-3 py- "/>
   <label className="block mt-4 text-sm font-medium">Room ID</label>
        <input 
        name="roomId"

        onChange={handleFormChange}
        value={details.roomId}
         type="text" 
         placeholder="Enter Room ID" className="w-full px-4 py-2 mt-4 border rounded focus:outline-none focus:ring-2 focus:ring-blue-600 bg-white text-black border rounded px-3 py-"/>
        </div>
        <div className="flex justify-between mt-4">
            <button  onClick={JoinRoom} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 w-full mr-2">Join Room</button>
            <button  onClick={CreateRoom} className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 w-full ml-2">Create Room</button>
        </div>
    </div>
    </div>
  )
}

export default ChatRoom;
