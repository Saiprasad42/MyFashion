import React, { useState } from 'react';

export const MovieContext = React.createContext();

//Using Context Hooke Api...
export const MovieProvider = (props) => {
    const [movies, setMovies] = useState([]);

    return (
        <MovieContext.Provider value={{
            movies,
            initMovies: movies => setMovies(movies),
            addMovie: movie => setMovies([...movies,  movie]),
            //deleteMovie: MovieId => setMovies(movies.filter(movie => movie.MovieId !== MovieId))
        }}>
            {props.children}
        </MovieContext.Provider>
    )
}