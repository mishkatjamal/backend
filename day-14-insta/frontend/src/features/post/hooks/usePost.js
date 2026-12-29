import { useContext, useEffect } from "react";
import { getFeed,createPost, likePost, unLikePost } from "../services/post.api";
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

    const handleLike = async (post)=>{
        const data = await likePost(post)
        await handleFeed()
        
    }

     const handleUnLike = async (post)=>{
        const data = await unLikePost(post)
        await handleFeed()
    }

    useEffect(() => {
      handleFeed()
    }, [])
    
    return {loading,feed,post,handleFeed,handleCreatePost,handleLike,handleUnLike}
}

