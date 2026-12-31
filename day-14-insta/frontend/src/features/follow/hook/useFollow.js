import { useContext } from "react"
import { followContext } from "../follow.context"
import { getFollowers, getFollowing } from "../services/follow.api"

export const useFollow =()=>{
    const context = useContext(followContext)

    const {followers,setfollowers,following,setfollowing} = context

    const handleFollowers = async()=>{
       try {
        const data = await getFollowers()
        setfollowers(data.followers)
    } catch (err) {
        console.log("API error:", err.response?.status, err.response?.data || err.message)
    }
    }

    const handleFollowing =async()=>{
        try {
        const data = await getFollowing()
        setfollowing(data.following)
    } catch (err) {
        console.log("API error:", err.response?.status, err.response?.data || err.message)
    }
    }

    return { followers, following, handleFollowers,handleFollowing }
}