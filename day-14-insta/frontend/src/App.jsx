import React from 'react'
import Router from './features/routes/Router'
import { AuthProvider } from './features/auth/auth.context.jsx'
import { PostContextProvider } from './features/post/post.context.jsx'
import {FollowContextProvider} from "../src/features/follow/follow.context.jsx"
const App = () => {
  return (
    <AuthProvider>
      <PostContextProvider>
        <FollowContextProvider>
      <Router/>
      </FollowContextProvider>
      </PostContextProvider>
      </AuthProvider>
   
  )
}

export default App