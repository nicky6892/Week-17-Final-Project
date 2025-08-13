// pages/Favorites.tsx
// This component displays a list of the user's favorite movies.

import React from 'react';
import { Container, Card } from 'react-bootstrap';
import MovieList from '../components/MovieList';

const Favorites = ({ movies, onDeleteMovie, onToggleWatched, onToggleFavorite }) => {
  return (
    <Container className="text-center">
      <h1>Favorite Movies</h1>
      {/* Check if there are any favorite movies */}
      {movies.length > 0 ? (
        <MovieList
          movies={movies}
          onDelete={onDeleteMovie}
          onToggleWatched={onToggleWatched}
          onToggleFavorite={onToggleFavorite}
        />
      ) : (
        // Display a message if there are no favorite movies.
        <Card className="mt-4">
          <Card.Body>
            <Card.Text>You don't have any favorite movies yet. Add some from the Movies page!</Card.Text>
          </Card.Body>
        </Card>
      )}
    </Container>
  );
};

export default Favorites;