import Router from "./features/routes/router"
import { AuthProvider } from "./features/auth/auth.context.jsx"
const App = () => {
  
  return (
   <AuthProvider>
     <Router/>
   </AuthProvider>
  )
}

export default App