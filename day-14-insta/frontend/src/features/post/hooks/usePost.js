import { useContext, useEffect } from "react";
import { getFeed,createPost } from "../services/post.api";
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

    const handleCreatePost = async (imageFile,caption)=>{
        setloading(true)
        const data = await createPost(imageFile,caption)
        setfeed([data.post,...feed])
        setloading(false)
    }

    useEffect(() => {
      handleFeed()
    }, [])
    
    return {loading,feed,post,handleFeed,handleCreatePost}
}

