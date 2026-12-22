import React, { useRef, useState, } from 'react'
import { usePost } from '../hooks/usePost'
import {useNavigate} from "react-router-dom"
const CreatePost = () => {

    const [caption, setcaption] = useState("")
    const postImageInputFeildRef = useRef(null)
    const navigate = useNavigate()

    const {loading,handleCreatePost} = usePost()

    async function submitHandler(e){
        e.preventDefault()
        const file = postImageInputFeildRef.current.files[0]
        await handleCreatePost(file,caption)
        navigate("/")
    }

    if(loading){
        return (<h1>Loading...</h1>)
    }
  return (

    <main>
        <div className="form-container">
            <form onSubmit={submitHandler}>
                <label htmlFor="postImage">Select Image</label>
                <input ref={postImageInputFeildRef} hidden type="file" placeholder='Select image' id='postImage' />
                <input  value={caption}
                onChange={(e)=>{setcaption(e.target.value)}}
                type="text" placeholder='Enter caption' />
                <button>Submit</button>
            </form>
        </div>
    </main>
  )
}

export default CreatePost