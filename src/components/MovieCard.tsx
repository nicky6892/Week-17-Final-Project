// components/MovieCard.tsx
import React from 'react';
import { Card } from 'react-bootstrap';
import MovieActionButtons from './MovieActionButtons';
// The 'Link' component is no longer needed since titles are not clickable
// import { Link } from 'react-router-dom';
import './MovieCard.css';

const MovieCard = ({ movie, onDelete, onToggleWatched, onToggleFavorite, onEdit }) => {
  return (
    <Card className="h-100 position-relative">
      <button className="edit-button" onClick={onEdit}>
        ✏️
      </button>
      <Card.Body className="d-flex flex-column text-center">
        <Card.Title>
          {/* The movie title is now plain text and no longer a link */}
          {movie.title}
        </Card.Title>
        <Card.Text>
          <span className={`badge bg-primary me-2`}>{movie.genre}</span>
          <span className={`badge bg-secondary`}>{movie.type}</span>
        </Card.Text>
        <div className="mt-auto">
          <p>Rating: {movie.rating}/10</p>
          <MovieActionButtons
            movie={movie}
            onDelete={onDelete}
            onToggleWatched={onToggleWatched}
            onToggleFavorite={onToggleFavorite}
          />
        </div>
      </Card.Body>
    </Card>
  );
};

export default MovieCard;