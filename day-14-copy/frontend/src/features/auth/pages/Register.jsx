import React, { useState } from 'react'
import {Link} from "react-router-dom"
import "./form.scss"

const Register = () => {   
    /* use state */
    const [username, setusername] = useState("")
    const [email, setemail] = useState("")
    const [password, setpassword] = useState("") 
    /* use state */ 

    /* submit handler */
    function submitHandler(e){
        e.preventDefault()
        
    }
return (
    <main>
        <div className="form-container">
            <h2>Register</h2>

            <form onSubmit={submitHandler}>
                <input onChange={(e)=>{
                    setusername(e.target.value)
                }}
                type="text" placeholder='Enter username' />

                <input onChange={(e)=>{
                    setemail(e.target.value)
                }}
                type="email" placeholder='Enter email' />

                <input onChange={(e)=>{
                    setpassword(e.target.value)
                }}
                type="password" placeholder='Enter password' />

                <button>Register</button>
            </form>

            <p>Already have an account! <Link to="/login">Login</Link></p>
        </div>
    </main>
)
}

export default Register