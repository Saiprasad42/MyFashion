import MovieData from './MovieData';

let currentID = 3;

export default class MovieApi {
	static getAllMovies() {
		return JSON.parse(JSON.stringify(MovieData.movies));
	}
    static getMovieById(MovieId){
        return MovieData.movies.find(movie =>movie.MovieId === parseInt(MovieId));
    }

	static saveMovie(movie) {
		movie.MovieId = ++currentID;
		MovieData.movies.push(movie);
        return movie;
	}
    static deleteMovie(MovieId){
        const index = MovieData.movies.findIndex(movie =>movie.MovieId === parseInt(MovieId));
        if(index !== -1 ){
            MovieData.movies.splice(index,1);
        }
    }

}
