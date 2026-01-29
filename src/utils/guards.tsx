import {Navigate} from 'react-router-dom'
import { getToken } from '@/services/token.service'
import type { ReactNode } from 'react'

type Props = {
  children: ReactNode
}
export const PrivateRoute =({children}: Props)=>{
    const token=getToken()
    return token ?<>{children}</> :<Navigate to ='/login' replace/>
}

export const PublicRoute=({children}: Props)=>{
  const token=getToken()
    return token ?children :<Navigate to ='/' replace/>
}