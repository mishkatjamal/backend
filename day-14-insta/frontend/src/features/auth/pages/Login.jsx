import React, { useState } from 'react'
import {data, Link} from "react-router-dom"
import "../pages/form.scss"
import axios from "axios"
const Login = () => {
  /* state variables */
  const [username, setusername] = useState("")
  const [password, setpassword] = useState("")
  /* state variables */

/* subumit handler  */
async function submitHandler(e){
  e.preventDefault()
  
  const response = await axios.post("http://localhost:3000/api/auth/login",{
    username,
    password
  },{withCredentials:true})
  
console.log(response.data);

 
  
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