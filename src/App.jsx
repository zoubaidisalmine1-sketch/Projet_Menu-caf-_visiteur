import './App.css'
import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom';

import NotFound from "./Pages/NotFound";
import Contact from "./Pages/Contact";
import Accueil from "./Pages/Accueil";
import NavBar from './Components/Navbar';
import Catalogue from './Pages/Catalogue';
import Statistiques from './Pages/Statistiques';



function App() {
  const router = createBrowserRouter([
    {
      path: "/", element: <NavBar/>,
      children: [
        { index: true, element: <Accueil /> },
        { path: "catalog", element: <Catalogue /> },
        { path: "contact", element: <Contact /> },
        { path: "stat", element: <Statistiques /> },
        { path: "*", element: <NotFound /> },
      ]
    }
  ])

  return (
    <RouterProvider router={router} />
  )
}

export default App