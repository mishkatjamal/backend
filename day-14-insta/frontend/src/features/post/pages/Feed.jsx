import { useEffect } from 'react';
import Post from '../components/Post';
import { usePost } from '../hooks/usePost';
import Nav from '../../shared/Nav';
import Follow from '../../follow/pages/Follow';


const Feed = () => {
    const {loading,feed,post,handleFeed,handleLike,handleUnLike} = usePost()

    useEffect(() => {
     handleFeed()
    }, [])
    
    

    if(loading || !feed){
        return (<main><h1>Loading</h1></main>)
    }
    /* console.log(feed); */
    
    
  return (
    <main>
       <Nav/>
       <Follow/>
        <div className="post-container">
         
          {feed.map((ele,idx)=>{
            return <Post key={idx}
             user={ele.user} post={ele} loading={loading} handleLike={handleLike} handleUnLike={handleUnLike}/>
            
          })}
    
        </div>
    </main>
  )
}

export default Feed