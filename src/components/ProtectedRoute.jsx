import { Navigate, Outlet, useLocation } from "react-router-dom"
import { useAuth } from "../context/authContext"
import Spinner from "./Spinner";


export default function ProtectedRoute() {

    const {user ,isLoading} = useAuth()
    const location = useLocation()

    if(isLoading){
        return <div className="flex justify-center py-20 text-blue-600"><Spinner size={32} /></div>;
    }
    if(!user){
        return <Navigate to="/login" state={{from:location}} replace/>
    }

  return <Outlet/>

}
