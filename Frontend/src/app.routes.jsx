import { createBrowserRouter } from "react-router";
import Login from "./feautures/auth/pages/Login";
import Register from "./feautures/auth/pages/Register";
import Protected from "./feautures/auth/component/Protected";

export const router = createBrowserRouter([
    {
    path: "/login",
   element: <Login/>
},
{
    path: "/register",
    element: <Register/>
},
{
    path: "/",
    element: <Protected> 
        <h1> Home Page</h1>
         </Protected>
}
])
