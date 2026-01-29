import {api} from './axios'
import {setToken,setRefreshToken} from './token.service'

type LoginPayload ={
email:string,
password: string
}

type RegisterPayload ={
name:string
email:string,
password: string
}

export const loginService=async(data:LoginPayload)=>{
const res =await api.post('/auth/login',data)
const{access_token, refresh_token} =res.data
setToken(access_token)
setRefreshToken(refresh_token)
return res.data
}

export const registerService=async(data:RegisterPayload)=>{
const res= await api.post('/users',data)
return res.data
}