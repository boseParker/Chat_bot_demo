import axios from 'axios';

const API=axios.create({
    baseURL:"http://127.0.0.1:8000/api"
})

export const sendMessage=async(message)=>{
    try{
        const res=await API.post('/chat/',{message})
        return res.data
    }
    catch(err){
        console.error("Error sending message:",err);
    }
}

export const getChats=async()=>{
    const res=await API.get('/chat/')
    return res.data
}