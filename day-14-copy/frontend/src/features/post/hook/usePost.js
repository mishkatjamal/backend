import { useContext } from "react"
import { postContext } from "../post.context"
import { getFeed } from "../services/post.api"

export const usePost =()=>{
    const context = useContext(postContext)

    const {loading,setloading,post,setpost,feed,setfeed} = context

     const  hangleFeed = async ()=>{
        setloading(true)
        const data = await getFeed()
        setfeed(data.feed)
        setloading(false)
    }
    return {loading,feed,post,hangleFeed}
}