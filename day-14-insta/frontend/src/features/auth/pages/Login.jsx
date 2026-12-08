import React, { useState } from 'react'
import {data, Link} from "react-router-dom"
import "../pages/form.scss"
import { useAuth } from '../hooks/useAuth'
import { useNavigate } from 'react-router-dom'

const Login = () => {
  /* state variables */
  const [username, setusername] = useState("")
  const [password, setpassword] = useState("")
  /* state variables */


  const {handleLogin,loading} = useAuth()
  const navigate = useNavigate()

  if(loading){
    return <h1>Loading...</h1>
  }
  
/* subumit handler  */
async function submitHandler(e){
  e.preventDefault()

  await handleLogin(username,password)
  navigate("/")
  
}
/* subumit handler  */

  return (
    <main>
      <div className='form-container'>
        <h2>Login</h2>
        <form onSubmit={submitHandler}>

          <input onChange={(e)=>{
            setusername(e.target.value)
          }}
           type="text" placeholder='Username' />

          <input onChange={(e)=>{
            setpassword(e.target.value)
          }}
           type="password" placeholder='password' />

          <button>Login</button>
        </form>
        <div>
          <p>Dont have account create account <Link className='toggleBtn' to='/register'>Register</Link></p>
        </div>
      </div>
    </main>
  )
}

export default Login