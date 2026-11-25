import { Navigate, Outlet, useLocation } from "react-router-dom"
import { useAuth } from "../context/authContext"


export default function ProtectedRoute() {

    const {user ,isLoading} = useAuth()
    const location = useLocation()

    if(isLoading){
        return <div className='flex justify-center items-center h-screen'>Loading...</div>
    }
    if(!user){
        return <Navigate to="/login" state={{from:location}} replace/>
    }

  return <Outlet/>

}
