import React from 'react';
import { createBrowserRouter, RouterProvider, Navigate, NavLink, Outlet} from "react-router-dom";
import AllMovies from './AllMovies';
import AddMovie from './AddMovie';
import MovieDetails from './MovieDetails';
import {MovieProvider} from './MovieContext';
import './index.css';

const MainNavigation = () => {
  return (
    <nav>
      <NavLink to="/movies">
        Movies
      </NavLink>
    </nav>
  );
} 

const Layout = () => {
  return (
    <>
      <MainNavigation />      
      <Outlet />
    </>
  )};

const router = createBrowserRouter([
  {
      element: <Layout />,
      children: [
          {
              path: "/",
              element: <AllMovies />
          },
          {
              path: '/addMovie',
              element: <AddMovie />
          },
          {
            path: "/movies/:MovieId",
            element: <MovieDetails />
          },
     ]    
  }
]);
//Using ContextHooke Api......
const App = () => {
  return (
    <MovieProvider>
        <RouterProvider router={router} />
    </MovieProvider>
  )
} 
export default App;