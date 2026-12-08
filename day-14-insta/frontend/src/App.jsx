import React from 'react'
import Router from './features/routes/Router'
import { AuthProvider } from './features/auth/auth.context.jsx'

const App = () => {
  return (
    <AuthProvider>
      <Router/>
      </AuthProvider>
   
  )
}

export default App