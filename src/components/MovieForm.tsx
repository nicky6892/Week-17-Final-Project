// components/MovieForm.tsx
import React, { useState, useEffect } from 'react';
import { Button, Form, Card } from 'react-bootstrap';

const MovieForm = ({ onAddMovie, onUpdateMovie, editingMovie, setEditingMovie }) => {
  const initialState = {
    title: '',
    genre: '',
    type: 'Movie',
    rating: '',
    watched: false,
    isFavorite: false,
  };

  const [formData, setFormData] = useState(initialState);

  useEffect(() => {
    if (editingMovie) {
      setFormData(editingMovie);
    } else {
      setFormData(initialState);
    }
  }, [editingMovie]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingMovie) {
      onUpdateMovie(formData);
    } else {
      onAddMovie(formData);
    }
    setFormData(initialState);
    setEditingMovie(null);
  };
  
  return (
    <Card className="p-3">
      <Card.Title>{editingMovie ? 'Edit Movie' : 'Add New Movie'}</Card.Title>
      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3">
          <Form.Label>Title</Form.Label>
          <Form.Control
            type="text"
            name="title"
            value={formData.title}
            onChange={handleInputChange}
            required
          />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Genre</Form.Label>
          <Form.Control
            type="text"
            name="genre"
            value={formData.genre}
            onChange={handleInputChange}
            required
          />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Type</Form.Label>
          <Form.Select
            name="type"
            value={formData.type}
            onChange={handleInputChange}
          >
            <option>Movie</option>
            <option>TV Show</option>
          </Form.Select>
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Rating</Form.Label>
          <Form.Control
            type="number"
            name="rating"
            value={formData.rating}
            onChange={handleInputChange}
            required
            min="1"
            max="10"
          />
        </Form.Group>
        <Button variant="primary" type="submit">
          {editingMovie ? 'Update Movie' : 'Add Movie'}
        </Button>
      </Form>
    </Card>
  );
};

export default MovieForm;