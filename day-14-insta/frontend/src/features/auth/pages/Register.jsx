import React, { useState } from 'react'
import {data, Link} from "react-router-dom"
import "../pages/form.scss"
import { useAuth } from '../hooks/useAuth'
import { useNavigate } from 'react-router-dom'

const Register = () => {
  /* state variables */
  const [username, setusername] = useState("")
  const [email, setemail] = useState("")
  const [password, setpassword] = useState("")
  /* state variables */
  const {handleRegister,loading} = useAuth()
  const navigate =useNavigate()

  if(loading){
    return <h1>Loading...</h1>
  }
  
/* subumit handler  */
async function submitHandler(e){
  e.preventDefault()
  
  handleRegister(username,email,password)
  .then(res=>{
    console.log(res);
    navigate("/")
  })
  
}
/* subumit handler  */

  return (
    <main>
      <div className='form-container'>
        <h2>Register</h2>
        <form onSubmit={submitHandler}>

          <input onChange={(e)=>{
            setusername(e.target.value)
          }}
           type="text" placeholder='Username' />

           <input onChange={(e)=>{
            setemail(e.target.value)
          }}
           type="text" placeholder='email' />

          <input onChange={(e)=>{
            setpassword(e.target.value)
          }}
           type="password" placeholder='password' />

          <button>Login</button>
        </form>
        <div>
          <p>Already  have account  <Link className='toggleBtn' to='/login'>Login</Link></p>
        </div>
      </div>
    </main>
  )
}

export default Register