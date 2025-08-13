// MovieListings.tsx
import React, { useState } from 'react';
import { Row, Col, Button, Modal } from 'react-bootstrap';
import MovieCard from '../components/MovieCard';
import MovieForm from '../components/MovieForm';

const MovieListings = ({
  movies,
  onAddMovie,
  onUpdateMovie,
  onDeleteMovie,
  onToggleWatched,
  onToggleFavorite
}) => {
  const [editingMovie, setEditingMovie] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const handleShow = () => setShowModal(true);
  const handleClose = () => {
    setShowModal(false);
    setEditingMovie(null);
  };

  const handleEdit = (movie) => {
    setEditingMovie(movie);
    handleShow();
  };

  return (
    <>
      {/* ADDED: The text-center class to center the heading */}
      <h1 className="mb-4 text-center">My Movie Watchlist</h1>
      
      {/* ADDED: A div with the text-center class to center the button */}
      <div className="text-center">
        <Button variant="primary" onClick={handleShow} className="mb-4">
          Add Movie
        </Button>
      </div>

      <Row>
        {movies.map((movie) => (
          <Col key={movie.id} lg={4} md={6} sm={12} className="mb-4">
            <MovieCard
              movie={movie}
              onDelete={onDeleteMovie}
              onToggleWatched={onToggleWatched}
              onToggleFavorite={onToggleFavorite}
              onEdit={() => handleEdit(movie)}
            />
          </Col>
        ))}
      </Row>

      <Modal show={showModal} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>{editingMovie ? 'Edit Movie' : 'Add New Movie'}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <MovieForm
            onAddMovie={(newMovie) => { onAddMovie(newMovie); handleClose(); }}
            onUpdateMovie={(updatedMovie) => { onUpdateMovie(updatedMovie); handleClose(); }}
            editingMovie={editingMovie}
            setEditingMovie={setEditingMovie}
          />
        </Modal.Body>
      </Modal>
    </>
  );
};

export default MovieListings;