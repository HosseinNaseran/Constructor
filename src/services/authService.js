


export const authService={
    login:async(email , password)=>{
        return new Promise((resolve , reject )=>{
                setTimeout(() => {
                    if(email === "admin@gmail.com" && password === "1234"){
                        const mockUser = {id:1 , name : "Ali" , email : email};
                        const mockToken = "fake-token-1234"

                        localStorage.setItem("token" , mockToken)


                        resolve({user:mockUser , token :mockToken })
                    }else{
                        reject(new Error("invalid email or password"))
                    }
                }, 1000);
        })
    },
    logout:()=>{
        localStorage.removeItem("token")
    },
    getCurrentUser:()=>{
        const token = localStorage.getItem("token")

        if(token){
                return {id:1 , name:"Ali" , email:"admin@gmail.com"}
        }
        return null
    }
}