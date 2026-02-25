import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './components/Layout/Layout'
import Home from './components/Home/Home'
import Blog from './components/Blog/Blog'
import About from './components/About/About'
import NotFound from './components/NotFound/NotFound'
import BlogDetails from './components/Blog/Blog-details'

function App() {

  let routes = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        { index:true,  element: <Home /> },
        { path: "/blog", element: <Blog /> ,},
        { path: "/about", element: <About /> },
        { path:'*',element:<NotFound/>},
        { path: "blog/:slug", element: <BlogDetails /> },

      ]
    }
  ]);

  return <RouterProvider router={routes} />;
}

export default App;
