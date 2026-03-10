import React from 'react'
import {createBrowserRouter,RouterProvider} from 'react-router'
import RootLayout from './components/RootLayout'
import Home from './components/Home'
import Login from './components/Login'
import Register from './components/Register'
import UserDashboard from './components/UserDashboard'
import AuthorDashboard from './components/AuthorDashboard'
import ArticleLayout from './components/ArticleLayout'

function App() {
  let routerObj=createBrowserRouter([{
    path:"/",
    element:<RootLayout/>,
    children:[
      {
        path:'',
        element:<Home/>
      },
      {
        path:'login',
        element:<Login/>
      },
      {
        path:'register',
        element:<Register/>
      },
      {
        path:'userdashboard',
        element:<UserDashboard/>
      },
      {
        path:'authordashboard',
        element:<AuthorDashboard/>
      },
      {
        path:'articleLayout',
        element:<ArticleLayout/>
      }
    ]

  }])
  return <RouterProvider  router={routerObj} />
}

export default App