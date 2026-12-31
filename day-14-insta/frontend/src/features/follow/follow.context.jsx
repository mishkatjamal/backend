import { useState } from "react";
import { createContext } from "react";

export const followContext = createContext()
export const FollowContextProvider= ({children})=>{
    const [followers, setfollowers] = useState([])
    const [following, setfollowing] = useState([])

    return (
        <followContext.Provider value={{followers,setfollowers,following,setfollowing}}>
            {children}
        </followContext.Provider>
    )
}