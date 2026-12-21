import React, { useState } from 'react'
import {Link, useNavigate} from "react-router-dom"
import "./form.scss"
import {useAuth} from "../hooks/useAuth"

const Register = () => {   
    /* use state */
    const [username, setusername] = useState("")
    const [email, setemail] = useState("")
    const [password, setpassword] = useState("") 
    /* use state */ 

    /* use Auth */
    const {loading,handleRegister} = useAuth()
    const navigate = useNavigate()
    /* use Auth */

    /* submit handler */
    async function submitHandler(e){
        e.preventDefault()
        await handleRegister(username,email,password)
        navigate("/")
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