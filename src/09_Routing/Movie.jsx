import React from 'react';
import { Link } from 'react-router-dom';
import './index.css';

//Using Context Hooke Api........
const Movie = (props) => {

  /*const onDelete = (event) => {
    event.preventDefault();
    props.onDelete(props.MovieId);
  }*/

    const path = `/movies/${props.MovieId}`;
    return (
      <tr>
        <td><Link to={path}>{props.MovieId} </Link></td>
        <td>{props.MovieName}</td>
        <td>{props.LeadActor}</td>
        <td>{props.LeadActress}</td>
        <td>{props.YearofRelease}</td>
        <td>{props.Language}</td>
        <td>{props.children}</td>
        {/*<td><a href="about:blank" onClick={(e) => onDelete(e)}>Delete</a></td>*/}
      </tr>
    );
  }
export default Movie;