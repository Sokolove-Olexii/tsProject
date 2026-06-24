import { createBrowserRouter } from "react-router";
import AuthLayout from "../UI/AuthLayout/AuthLayout";
import App from "../App";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AuthLayout />,
    children: [
      {
        path: "/",
        element: <App />,
      },
    ],
  },
]);
