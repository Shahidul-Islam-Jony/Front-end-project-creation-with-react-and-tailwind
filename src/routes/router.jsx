import { createBrowserRouter } from "react-router";
import MainLayout from "../layouts/MainLayout";
import Home from "../pages/Home/Home";


export const router = createBrowserRouter([
    {
        path:'/',
        element:<MainLayout/>,
        errorElement: <div>Change this with error page</div>,
        children:[
            {
                path:'/',
                element:<Home/>
            },
            {
                path:'/about',
                element: <div>about us page</div>
            },
            {
                path:'/login',
                element: <div>Login page</div>
            }
        ]
    }
])
