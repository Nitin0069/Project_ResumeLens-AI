import { createBrowserRouter } from "react-router";
import Login from "./feautures/auth/pages/Login";
import Register from "./feautures/auth/pages/Register";
import Protected from "./feautures/auth/component/Protected";
import Home from "./feautures/interview/pages/home";
import Interview from "./feautures/interview/pages/Interview";

export const router = createBrowserRouter([
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },
  {
    path: "/",
    element: (
      <Protected>
        <Home />
      </Protected>
    ),
  },
  {
    path: "/interview/:interviewId",
    element: (
      <Protected>
        <Interview />
      </Protected>
    ),
  },
]);