type User={
    id:number
    email:string
    role: 'admin' | 'customer'

}

type AuthState ={
 user: User|null   
 isAuth: boolean
}

export const authStore :AuthState={
user:null,
isAuth:false
}

export const setAuth=(user:User)=>{
    authStore.user=user
    authStore.isAuth=true
}

export const cleanAuth=()=>{
    authStore.user=null
    authStore.isAuth=false
}