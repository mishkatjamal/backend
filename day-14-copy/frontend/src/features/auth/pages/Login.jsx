import React, { useState } from 'react'
import "./form.scss"
import {Link} from "react-router-dom"


const Login = () => {
    /* use state */
    const [username, setusername] = useState("")
    const [password, setpassword] = useState("")
     /* use state */

     /* form submit */
    function submitHandler(e){
        e.preventDefault()

     }

  return (
    <main>
        <div className="form-container">
            <h2>Login</h2>

            <form onSubmit={submitHandler}>
                <input onChange={(e)=>{
                    setusername(e.target.value)
                }}
                 type="text" placeholder='Enter username' />

                <input onChange={(e)=>{
                    setpassword(e.target.value)
                }}
                 type="password" placeholder='Enter password' />

                <button>Login</button>
            </form>

            <p>Already have an account! <Link to="/register">Register</Link></p>
        </div>
    </main>
  )
}

export default Login