// pages/MovieDetail.tsx
// This component displays details for a single movie based on the URL parameter.

import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Card, Button } from 'react-bootstrap';

const MovieDetail = ({ movies, onToggleWatched, onToggleFavorite }) => {
  // useParams() extracts the dynamic part of the URL (the movie ID).
  const { id } = useParams();
  // useNavigate() hook allows programmatic navigation.
  const navigate = useNavigate();

  // Find the movie object from the movies array that matches the ID from the URL.
  const movie = movies.find((movie) => movie.id === id);

  // If the movie is not found, display an error message and a back button.
  if (!movie) {
    return (
      <Container className="text-center mt-5">
        <Card>
          <Card.Body>
            <Card.Title>Movie not found!</Card.Title>
            <Button variant="primary" onClick={() => navigate('/movies')}>Go Back</Button>
          </Card.Body>
        </Card>
      </Container>
    );
  }

  // Determine button variants and text based on movie status.
  const watchedButtonVariant = movie.watched ? 'success' : 'secondary';
  const watchedButtonText = movie.watched ? 'Watched' : 'Mark as Watched';

  return (
    <Container className="text-center mt-5">
      <Card>
        <Card.Body>
          <Card.Title as="h1">{movie.title}</Card.Title>
          {/* Display movie details */}
          {movie.genre && <Card.Text className="lead">Genre: {movie.genre}</Card.Text>}
          {movie.rating && <Card.Text className="lead">Rating: {movie.rating}</Card.Text>}
          {movie.runtime && <Card.Text className="lead">Runtime: {movie.runtime}</Card.Text>}
          <Card.Text className="lead">
            Status: **{movie.watched ? 'Watched' : 'Not Watched'}**
          </Card.Text>
          <div className="d-flex justify-content-center mt-3">
            <Button
              variant={watchedButtonVariant}
              onClick={() => onToggleWatched(movie.id)}
              className="me-2"
            >
              {watchedButtonText}
            </Button>
            <Button
              variant={movie.isFavorite ? 'warning' : 'outline-warning'}
              onClick={() => onToggleFavorite(movie.id)}
              className="me-2"
            >
              {movie.isFavorite ? '❤️' : '♡'}
            </Button>
            <Button variant="info" onClick={() => navigate('/movies')}>
              Back to List
            </Button>
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default MovieDetail;