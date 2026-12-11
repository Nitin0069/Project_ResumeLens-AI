import "./style.scss"
import { RouterProvider } from "react-router"
import {router} from "./app.routes.jsx"
import { AuthProvider } from "./feautures/auth/services/auth.context.jsx"
import { InterviewProvider } from "./feautures/interview/context>jsx"

function App() {
 
  return (
    <>
    <AuthProvider>
<InterviewProvider>

      <RouterProvider router = {router} />
        </InterviewProvider>
  
          </AuthProvider>


    </>
  )
}

export default App
