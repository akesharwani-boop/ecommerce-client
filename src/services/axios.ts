import axios from 'axios'
import {getToken} from './token.service'
import {clearStorage} from  './storage.service'

export const api=axios.create({
    baseURL: 'https://fakeapi.platzi.com/api/v1'
})

api.interceptors.request.use((config)=>{
    const token =getToken()
    if(token) config.headers.Authorization=`Bearer ${token}`
    return config
})

api.interceptors.response.use(
    res=>res,                        
    async(err)=>{
    if(err.response?.status===401){
     clearStorage()
     window.location.href = '/login'

    }
    return Promise.reject(err)
    }
   
)