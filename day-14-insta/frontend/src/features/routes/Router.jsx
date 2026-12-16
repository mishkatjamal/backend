import React from 'react'
import {BrowserRouter,Routes,Route} from "react-router-dom"
import Login from "../auth/pages/Login"
import Register from "../auth/pages/Register"
import Feed from '../post/pages/Feed'
const Router = () => {
  return (
   <BrowserRouter>
   <Routes>
    <Route path='/' element={<Feed/>}/>
    <Route path='/login' element={<Login/>}/>
    <Route path='/register' element={<Register/>}/>
    
   </Routes>
   </BrowserRouter>
  )
}

export default Router