import React, { useEffect } from 'react'
import { usePost } from '../hook/usePost'
import Post from '../components/Post'

const Feed = () => {
    const {loading,feed,post,hangleFeed} = usePost()

     useEffect(() => {
     hangleFeed()
    }, [])
    
    if(loading || !feed){
        return (<main><h1>Loading</h1></main>)
    }

  return (
      <main>
        <div className="post-container">
          {feed.map((ele,idx)=>{
            return <Post key={idx}
             user={ele.user} post={ele}/>
            
          })}
    
        </div>
    </main>
  )
}

export default Feed