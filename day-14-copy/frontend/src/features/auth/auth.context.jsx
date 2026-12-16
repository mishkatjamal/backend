import { createContext, useState } from "react";
import { login,register } from "./services/auth.api";

const Authcontext = createContext()

export function AuthProvider({children}){
    /* usestate */
    const [loading, setloading] = useState(false)
    const [user, setuser] = useState(null)
    /* usestate */

    /* login */
    const handleLogin= async (username,password)=>{
        setloading(true)
                try {
                    const response = await login(username,password)
                setuser(response.user)
                } catch (err) {
                    console.log(err);
                    
                }finally{
                    setloading(false)
                }
    }

    /* register */
     const handleRegister= async (username,email,password)=>{
        setloading(true)
                try {
                    const response = await register(username,email,password)
                setuser(response.user)
                } catch (err) {
                    console.log(err);
                    
                }finally{
                    setloading(false)
                }
    }


    return (
        <Authcontext.Provider value={{loading,user,handleLogin,handleRegister}}>
            {children}
        </Authcontext.Provider>
    )
}