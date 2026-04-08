import React, { useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import MovieList from './MovieList';
import MovieApi from './data/MovieApi';
import {MovieContext} from './MovieContext';
import './index.css';

//Using Context Hooke Api........
const AllMovies = () => {
    const movieContextVal = useContext(MovieContext);
    useEffect(() => {
            const initialMovies =  MovieApi.getAllMovies();
            movieContextVal.initMovies(initialMovies);      
    }, []); 

    return (
        <>
           <h1>Movie List </h1>          
                <MovieList/>
                <br />
               <b><Link to="/addMovie">Add Movie</Link></b>
        </>
    );
}
export default AllMovies;