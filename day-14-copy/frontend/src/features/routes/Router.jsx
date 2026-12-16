import React from 'react'
import {BrowserRouter,Routes,Route} from "react-router-dom"
import Register from '../auth/pages/Register'
import Login from '../auth/pages/Login'

const Router = () => {
  return (
    <BrowserRouter>
    <Routes>
        <Route path='/' element={<h1>Welcome to home page</h1>}/>
        <Route path='/register' element={<Register/>}/>
        <Route path='/login' element={<Login/>}/>
    </Routes>
    </BrowserRouter>
  )
}

export default Router