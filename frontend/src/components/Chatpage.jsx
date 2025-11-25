import React, { useState, useRef, useEffect } from 'react';
import { MdAttachFile } from "react-icons/md";
import useChatContext from '../context/ChatContext';
import { useNavigate } from 'react-router';
import { BASE_URL } from '../configs/Axioshelper';  
import SockJS from "sockjs-client";
import Stomp from "stompjs";
import toast from 'react-hot-toast';
import { getMessages } from '../services/roomservice';
import { Chattime } from './Chattime';  
   


function Chatpage() {
  const {roomId, currentUser, connected,setConnected,setroomId,setcurrentUser}=useChatContext();
  

  const navigate=useNavigate()
  useEffect(()=>{
    if(!connected)
                 {navigate('/')}
         },[connected,roomId,currentUser])
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [stompClient, setStompClient] = useState(null);
  const inputRef = useRef(null);
  const  chatBOxref=useRef(null)


  // useEffect(()=>{

  //   try{

  //   }catch{

  //   }
  // })

  useEffect(()=>{
    async function loadMessages(){
      try{
        const messages= await getMessages(roomId)
          // console.log(messages)
          setMessages(messages)
        
      }catch(error){}
    }
    if(connected){
      loadMessages()
    }
  } ,[])

  useEffect(()=>{

    if(chatBOxref.current){
      chatBOxref.current.scroll({
        top:chatBOxref.current.scrollHeight,behavior:"smooth",
      })
    }
  },
        [messages]
      )

useEffect(()=>{const connectWebSocket=()=>{
  const socket=new SockJS(`${BASE_URL}/chat`)
  const client=Stomp.over(socket)
  client.connect({},()=>{
    setStompClient(client)
   
    toast.success('connected')
    client.subscribe(`/topic/room/${roomId}`,(message)=>{
     console.log(message)
    const newMessage=JSON.parse(message.body)
    setMessages((prev) => [...prev, newMessage])
    })
    
  })
}
if(connected){
  connectWebSocket()
}
},
[roomId]
)

// const sendMessage=async()=>{
//   if(stompClient && connected && input.trim()){
//     console.log(input)
//     const message={
//       sender:currentUser,
//       content:input,
//       roomId:roomId
//     }
//     stompClient.send(`/app/sendmessage/${roomId}`,
//       {},JSON.stringify(message))
//       setInput("")
//   }
// }
const sendMessage = () => {
    if (stompClient && connected && input.trim()) {
        const message = {
            sender: currentUser,
            content: input,
            roomId: roomId
        };

        stompClient.send( `/app/sendmessage/${roomId}`,
            {},
            JSON.stringify(message)
        );

        setInput("");
    }
};
function logout(){
stompClient.disconnect()
setConnected(false)
setroomId('')
setcurrentUser('')
navigate('/')

 
}



  return (
    <div>
<header className="flex justify-between items-center p-2 bg-gray-600 dark:bg-gray-900 fixed w-full top-0">
        <h1 className="text-2xl font-semibold shadow-md shadow-gray-700 p-2 rounded-lg mx-10">
          Room : <span>{roomId}</span>
        </h1>
        <h1 className="text-2xl font-semibold shadow-md shadow-gray-700 p-2 rounded-lg mx-10 right-50%">
          User : <span>{currentUser}</span>
        </h1>
        <button onClick={logout} className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 mx-10">
          Leave Room
        </button>
</header>

<main ref={chatBOxref} className="py-20 w2/3 h-screen overflow-auto dark:bg-gray-500">
    {messages.map((message, index) => {
      const isSelf = message.sender === currentUser;  
return (
      <div
        key={index}
        className={`flex items-start my-3 gap-2 ${isSelf ? 'justify-end' : 'justify-start'}`}
      >
         {!isSelf && (
          <img
            src="https://avatar.iran.liara.run/public/21"
            alt=""
            className="w-10 h-10 rounded-full"
          />
        )}
       <div
          className={`p-3 rounded-xl max-w-xs 
            ${isSelf ? 'bg-blue-600 text-white' : 'bg-gray-300 text-black'}`}
        >
          <p className="font-semibold">{message.sender}</p>
          <p>{message.content}</p>
          <p className="text-xs ml-auto">{Chattime(message.timeStamp)}</p>
        </div>
        {isSelf && (
          <img
            src="https://avatar.iran.liara.run/public/10"
            alt=""
            className="w-10 h-10 rounded-full"
          />
        )}

      </div>
    );
  })}
</main>

<div className="fixed bottom-2 w-full flex justify-center px-4">
        <div className="flex w-2/3 bg-gray-700 dark:bg-gray-700 p-2 rounded-full items-center gap-3">
         <input
            type="text"
            placeholder="Type a message..."
            className="flex-1 p-2 bg-gray-800 text-white rounded-full outline-none"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e)=>{
              if(e.key==="Enter"){
                sendMessage();
              }
            }}
           
          />

        
          <button className="flex items-center justify-center bg-green-600 text-white 
            w-10 h-10 rounded-full hover:bg-green-700">
            <MdAttachFile size={22} />
          </button>

       
          <button onClick={sendMessage} className="bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-700">
            Send
          </button>

        </div>
</div>
      </div>
  );
}

export default Chatpage;
