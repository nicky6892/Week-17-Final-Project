// components/MovieList.tsx
// This component displays a list of movies using a responsive grid layout from React Bootstrap.

import React from 'react';
import { Row, Col } from 'react-bootstrap';
import MovieCard from './MovieCard';

const MovieList = ({ movies, onDelete, onToggleWatched, onToggleFavorite }) => {
  // If there are no movies, display a message.
  if (!movies || movies.length === 0) {
    return <p>No movies in your list yet. Add some!</p>;
  }

  return (
    <Row xs={1} md={2} lg={3} className="g-4">
      {/* Map over the movies array and render a MovieCard for each movie */}
      {movies.map((movie) => (
        <Col key={movie.id}>
          <MovieCard
            movie={movie}
            onDelete={onDelete}
            onToggleWatched={onToggleWatched}
            onToggleFavorite={onToggleFavorite}
          />
        </Col>
      ))}
    </Row>
  );
};

export default MovieList;