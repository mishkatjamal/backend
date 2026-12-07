import React, { useState } from 'react'
import {data, Link} from "react-router-dom"
import "../pages/form.scss"
import axios from "axios"


const Register = () => {
  /* state variables */
  const [username, setusername] = useState("")
  const [email, setemail] = useState("")
  const [password, setpassword] = useState("")
  /* state variables */

/* subumit handler  */
async function submitHandler(e){
  e.preventDefault()
  
  const response = await axios.post("http://localhost:3000/api/auth/register",{
    username,
    email,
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