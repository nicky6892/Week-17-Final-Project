// components/MovieActionButtons.tsx
// This component groups the action buttons for a movie card.

import React from 'react';
import { Button } from 'react-bootstrap';

const MovieActionButtons = ({ movie, onDelete, onToggleWatched, onToggleFavorite }) => {
  // Determine the styling and text for the 'Watched' button based on the movie's status.
  const watchedButtonVariant = movie.watched ? 'success' : 'secondary';
  const watchedButtonText = movie.watched ? 'Watched' : 'Mark as Watched';

  return (
    <div className="d-flex justify-content-between align-items-center">
      {/* Button to toggle the 'watched' status */}
      <Button
        variant={watchedButtonVariant}
        onClick={() => onToggleWatched(movie.id)}
        className="me-2"
      >
        {watchedButtonText}
      </Button>
      {/* Button to toggle favorite status (heart icon) */}
      <Button
        variant={movie.isFavorite ? 'warning' : 'outline-warning'}
        onClick={() => onToggleFavorite(movie.id)}
        className="me-2"
      >
        {movie.isFavorite ? '❤️' : '♡'}
      </Button>
      {/* Button to delete the movie */}
      <Button
        variant="danger"
        onClick={() => onDelete(movie.id)}
      >
        Delete
      </Button>
    </div>
  );
};

export default MovieActionButtons;