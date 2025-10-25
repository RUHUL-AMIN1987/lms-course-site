import { createBrowserRouter } from "react-router";
import Layout from "../Layout/Layout";
import Home from "../Pages/Home";
import Wishless from "../Pages/Wishless";
import Login from "../Pages/Login";
import Registration from "../Pages/Registration";
import Products from "../Pages/Products";
import CardDetails from "../Pages/CardDetails";
import MyProfile from "../Pages/MyProfile";
import PrivateRoute from "../PrivateRoute/PrivateRoute";


const router = createBrowserRouter([
    {
        path:"/",
        element:<Layout></Layout>,
        children:[
            {
                index:true,
                Component:Home,
            },
            {
                path:"wishless",
                Component:Wishless,
            },
            {
                path:"login",
                Component:Login,
            },
            {
                path:"registration",
                Component:Registration,
            },
            {
                path:"products",
                Component:Products,
            },
            {
                path:"my-profile",
                element:<PrivateRoute><MyProfile></MyProfile></PrivateRoute>
            },
            {
                path:"card-details",
                Component:CardDetails,
            },
            {
                path:"card-details/:id",
                loader:()=>fetch('/Skill.json'),
                element:<PrivateRoute><CardDetails></CardDetails></PrivateRoute>
            },
        ]
    },
]);
export default router;
