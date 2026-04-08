import React ,{useContext}from 'react';
import { useNavigate } from 'react-router-dom'; // useNavigate is a React Hook provided by react-router-dom
import {MovieContext} from './MovieContext';
import MovieForm from './MovieForm';
import MovieApi from './data/MovieApi';
import './index.css';

// Container Component is one which interacts with model
const AddMovie = () => {
    const navigate = useNavigate();    
    const movieContextVal = useContext(MovieContext);
    const submitMovie = (movie) => {
        const newMovie =  MovieApi.saveMovie(movie);
        movieContextVal.addMovie(newMovie); // saving data into model
        navigate('/');
    }
    return (
        <MovieForm onSubmit={(movie) => submitMovie(movie)} />
    )
}
export default AddMovie;