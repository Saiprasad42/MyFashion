import React ,{useContext}from 'react';
import Movie from './Movie';
import { MovieContext } from './MovieContext';
import MovieApi from './data/MovieApi';

const MovieList = () => {
    const movieContextVal = useContext(MovieContext);
    /*const deleteMovie = (MovieId) => {
      MovieApi.deleteMovie(MovieId);
      movieContextVal.deleteMovie(MovieId);
    }*/
  
    const getMovieNodes = () => {
      const movieNodes = movieContextVal && movieContextVal.movies.map(movie => {
        return (
        <Movie key={movie.MovieId} MovieId={movie.MovieId} MovieName={movie.MovieName} LeadActor={movie.LeadActor} LeadActress={movie.LeadActress} YearofRelease={movie.YearofRelease} Language={movie.Language}>
          {movie.Collection}
        </Movie>
        )
    });
    return movieNodes;
}
    return (
      <div>
        <table>
          <thead>
            <tr>
              <th>MovieId</th>
              <th>MovieName</th>
              <th>LeadActor</th>
              <th>LeadActress</th>
              <th>YearofRelease</th>
              <th>Language</th>
              <th>Collection</th>
            </tr>
          </thead>
          <tbody>
           {getMovieNodes(movieContextVal)}
          </tbody>
        </table>
      </div>
    );
  }
export default MovieList;