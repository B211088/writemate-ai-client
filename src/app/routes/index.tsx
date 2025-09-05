import { createBrowserRouter } from "react-router-dom";
import { Suspense, lazy } from "react";
import LoginPage from "../../modules/auth/pages/LoginPage";
import AuthPage from "../../modules/auth/pages/AuthPage";
import LoadingPage from "./loading";
import ErrorPage from "./error";



export const router = createBrowserRouter([
  {
    path: "/auth",
    element: (<Suspense fallback={<LoadingPage/>}><AuthPage /></Suspense>),
    children: [
    {
        path: "login",
        element: (<Suspense fallback={<LoadingPage/>}><LoginPage /></Suspense>),
        errorElement: <ErrorPage/>
    },
    ],
    errorElement: <ErrorPage/>
  },
  
]);
