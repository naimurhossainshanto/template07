import { createBrowserRouter, RouterProvider } from "react-router-dom"
import AppLayout from "./components/AppLayout"
import Home from "./pages/Home"
import Login from "./pages/Login"
import SignUp from "./pages/SignUp"
import Account from "./pages/Account"



const App = () => {
  const router = createBrowserRouter([
       {path:"/", element:<AppLayout/>, children:[
        {path:"/", element:<Home/>},
        {path:"/login", element:<Login/>},
        {path:"/signup", element:<SignUp/>},
        {path:"/account", element:<Account/>},
       ]}
  ])
  return (
    <div><RouterProvider router={router}/> </div>
  )
}

export default App