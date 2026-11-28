import { createBrowserRouter } from "react-router";
import Login from "./feautures//authFolder/pages/Login";
import Register from "./feautures/authFolder/pages/Register";

export const router = createBrowserRouter([
    {
    path: "/login",
   element: <Login/>
},
{
    path: "/register",
    element: <Register/>
}
])
