import {createContext, useContext, useEffect, useState } from "react"
import { authService } from "../services/authService"

    const AuthContext = createContext()

    export function AuthProvider({children}){
        const [user , setUser] = useState(null)
        const [isLoading , setIsLoading] = useState(true)


        useEffect(()=>{
        const  token = localStorage.getItem("token")

            if(token){
                setUser({id:1 , name:"Ali" , email:"admin@gmail.com"})
            }


            setIsLoading(false)
        },[])

     

const login = async(email , password)=>{
    try {
         const data = await authService.login(email , password)

            localStorage.setItem("token", data.token)

        setUser(data.user)
    } catch (error) {   
         throw error
    }
}

    const logout = ()=>{
        localStorage.removeItem("tocken")
        setUser(null)
        authService.logout()
    }

    return(
        <AuthContext.Provider value={{user , isLoading , login , logout}}>
            {children}
        </AuthContext.Provider>
    )

    }

    export function useAuth(){
        return useContext(AuthContext)
    }

   