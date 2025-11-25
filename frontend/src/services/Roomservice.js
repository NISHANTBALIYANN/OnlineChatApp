


// export const createRoom = async (roomdetail) => {

// const response=  await http.post("/api/v1/rooms", roomdetail,{
//     headers: {
//       "Content-Type": "text/plain",
//     },  
// });
// return response.data;
// }

// export const joinChatApi= async(roomId)=>{
// const response= await http.get(`/api/v1/rooms/${roomId}`)
//     return response.data;
// }import { http } from "../configs/Axioshelper";


import { http } from "../configs/Axioshelper";

export const createRoom = async (roomdetail) => {
  const response = await http.post("/api/v1/rooms", roomdetail, {
    headers: {
      "Content-Type": "text/plain",
    },
  });
  return response.data;
};

export const joinChatApi = async (roomId) => {
  
  const response = await http.get(`/api/v1/rooms/${roomId}`); // FIXED
  return response.data;
};
export const getMessages=async(roomId,size=5,page=0)=>{
  const response=await http.get(`/api/v1/rooms/${roomId}/messages?size=${size}&page=${page}`)
  return response.data;
}

