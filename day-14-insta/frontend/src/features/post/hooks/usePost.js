import { useContext } from "react";
import { getFeed } from "../services/post.api";
import { PostContext } from "../post.context";

export const usePost =()=>{
    const context = useContext(PostContext)

    const {loading,setloading,post,setpost,feed,setfeed} = context

    const handleFeed = async()=>{
        setloading(true)
        const data = await getFeed()
        setfeed(data.feed)
        setloading(false)

    }

    return {loading,feed,post,handleFeed}
}

