import React from 'react'
import Router from './features/routes/Router'
import { AuthProvider } from './features/auth/auth.context.jsx'
import { PostContextProvider } from './features/post/post.context.jsx'

const App = () => {
  return (
    <AuthProvider>
      <PostContextProvider>
      <Router/>
      </PostContextProvider>
      </AuthProvider>
   
  )
}

export default App