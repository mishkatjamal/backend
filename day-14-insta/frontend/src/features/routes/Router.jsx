import React from 'react'
import {BrowserRouter,Routes,Route} from "react-router-dom"
import Login from "../auth/pages/Login"
import Register from "../auth/pages/Register"
const Router = () => {
  return (
   <BrowserRouter>
   <Routes>
    <Route path='/' element={<p>welcome to my website</p>}/>
    <Route path='/login' element={<Login/>}/>
    <Route path='/register' element={<Register/>}/>
   </Routes>
   </BrowserRouter>
  )
}

export default Router