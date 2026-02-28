import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./pages/blog/Home";
import BlogLayout from "./components/blog/BlogLayout";
import Categorie from "./pages/blog/Categorie";
import Posts from "./pages/blog/Posts";
import LayoutAdmin from "./components/admin/LayoutAdmin";
import HomeAdmin from "./components/admin/HomeAdmin";
import CategorieAdm from "./pages/admin/CategorieAdm";
import PostsAdm from "./pages/admin/PostsAdm";
import ListeCategorie from "./pages/admin/ListeCategorie";
import ListePosts from "./pages/admin/ListePosts";
import Single from "./pages/blog/Single";
import PageNotFound from "./PageNotFound";
import UserLogin from "./pages/admin/UserLogin";
import UserRegister from "./pages/admin/UserRegister";
import Home2 from "./pages/blog/Home2";
import Detail from "./pages/blog/Detail";
import Contact from "./pages/admin/Contact";
import About from "./pages/admin/About";
import ListeContact from "./pages/admin/ListeContact";
import ListeAbout from "./pages/admin/ListeAbout";
import BlogAbout from "./pages/blog/BlogAbout";
 

// import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
function App() {
  
  const router=createBrowserRouter([
    {
      path:"admin",
      element:<UserLogin/>
    },
    // blogLayout
    {
      
      path:"/",
      element:<Home2/>, 
      // children:[
      //   {
      //     path:"/",
      //     element:<Home2/>
      //   },
      //   {
      //     path:"/cat",
      //     element:<Categorie/>
      //   },
      //   {
      //     path:"/blog",
      //     element:<Posts/>
      //   },
      //   {
      //     path:"/single/:id",
      //     element:<Single/>
      //   },
      //   {
      //     path:"*",
      //     element:<PageNotFound/>
      //   }
      // ]
    },
    {
       
      path:"/singles/:id",
      element:<Detail/>,
  
     
    },
    {
       
      path:"/category/:id",
      element:<Categorie/>,
  
     
    },
    {
      path:"/about-us",
      element:<BlogAbout/>
    },
    // LayoutAdmin
    {
      
      path:"/",
      element:<LayoutAdmin/>,
      children:[
        {
          path:"/admin",
          element:<HomeAdmin/>
        },
        {
          path:"/admin/categ",
          element:<CategorieAdm/>
        },
        {
          path:'/admin/listcat',
          element:<ListeCategorie/>
        },
        {
          path:"/admin/posts",
          element:<PostsAdm/>
        },
        {
          path:"/admin/listeposts",
          element:<ListePosts/>
        },
        {
          path:"/admin/register",
          element:<UserRegister/>
        },
        {
          path:"/admin/contact",
          element:<Contact/>
        },
        {
          path:"/admin/listcontact",
          element:<ListeContact/>
        },
        {
          path:"/admin/about",
          element:<About/>
        },
        {
          path:"/admin/listabout",
          element:<ListeAbout/>
        },
        {
          path:"*",
          element:<PageNotFound/>
        }

      ]
    }
  ])
    return <RouterProvider router={router}/>
   
}

export default App
