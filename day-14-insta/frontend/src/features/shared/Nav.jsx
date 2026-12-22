import React from 'react'
import { useNavigate } from 'react-router-dom'
import "./nav.scss"
const Nav = () => {
    const navigate = useNavigate()

  return (
    <div className='nav-main'>
        <h3>create post</h3>
        <button onClick={()=>{
            navigate("/create-post")
        }}>Create post</button>
    </div>
  )
}

export default Nav