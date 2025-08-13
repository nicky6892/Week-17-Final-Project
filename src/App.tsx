// App.tsx
// Main application component managing global state, API interactions, and routing.

import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Container } from 'react-bootstrap';
// Import custom components and pages
import Header from './components/Header';
import MovieListings from './pages/MovieListings';
import MovieDetail from './pages/MovieDetail';
import Home from './pages/Home';
import Favorites from './pages/Favorites';
import './App.css';

function App() {
  const [movieList, setMovieList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('https://6899282bddf05523e560966b.mockapi.io/movies')
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        setMovieList(data);
        setLoading(false);
      })
      .catch((error) => {
        setError(error.message);
        setLoading(false);
      });
  }, []);

  const handleAddMovie = (newMovie) => {
    fetch('https://6899282bddf05523e560966b.mockapi.io/movies', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(newMovie),
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to add movie');
        }
        return response.json();
      })
      .then((savedMovie) => {
        setMovieList((prevList) => [...prevList, savedMovie]);
      })
      .catch((error) => {
        console.error('Error adding movie:', error);
      });
  };

  const handleUpdateMovie = (updatedMovie) => {
    fetch(`https://6899282bddf05523e560966b.mockapi.io/movies/${updatedMovie.id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updatedMovie),
    })
      .then((response) => {
        if (!response.ok) throw new Error('Failed to update movie');
        return response.json();
      })
      .then((updatedMovieFromAPI) => {
        setMovieList((prevMovies) =>
          prevMovies.map((movie) =>
            movie.id === updatedMovieFromAPI.id ? updatedMovieFromAPI : movie
          )
        );
      })
      .catch((error) => {
        console.error('Error updating movie:', error);
      });
  };

  const handleDeleteMovie = (id) => {
    fetch(`https://6899282bddf05523e560966b.mockapi.io/movies/${id}`, {
      method: 'DELETE',
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to delete movie');
        }
        setMovieList((prevList) => prevList.filter((movie) => movie.id !== id));
      })
      .catch((error) => {
        console.error('Error deleting movie:', error);
      });
  };

  const handleToggleWatched = (id) => {
    const movieToUpdate = movieList.find((movie) => movie.id === id);
    if (!movieToUpdate) return;
    const updatedMovie = { ...movieToUpdate, watched: !movieToUpdate.watched };
    fetch(`https://6899282bddf05523e560966b.mockapi.io/movies/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedMovie),
    })
      .then((response) => {
        if (!response.ok) throw new Error('Failed to update movie');
        return response.json();
      })
      .then((updatedMovieFromAPI) => {
        setMovieList((prevMovies) =>
          prevMovies.map((movie) =>
            movie.id === id ? updatedMovieFromAPI : movie
          )
        );
      })
      .catch((error) => {
        console.error('Error updating movie:', error);
      });
  };

  const handleToggleFavorite = (id) => {
    const movieToUpdate = movieList.find((movie) => movie.id === id);
    if (!movieToUpdate) return;
    const updatedMovie = { ...movieToUpdate, isFavorite: !movieToUpdate.isFavorite };
    fetch(`https://6899282bddf05523e560966b.mockapi.io/movies/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedMovie),
    })
      .then((response) => {
        if (!response.ok) throw new Error('Failed to update movie');
        return response.json();
      })
      .then((updatedMovieFromAPI) => {
        setMovieList((prevMovies) =>
          prevMovies.map((movie) =>
            movie.id === id ? updatedMovieFromAPI : movie
          )
        );
      })
      .catch((error) => {
        console.error('Error updating movie:', error);
      });
  };

  if (loading) return <p>Loading movies...</p>;
  if (error) return <p>Error loading movies: {error}</p>;

  return (
    <div>
      <Header />
      <Container className="mt-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/movies"
            element={
              <MovieListings
                movies={movieList}
                onAddMovie={handleAddMovie}
                onUpdateMovie={handleUpdateMovie}
                onDeleteMovie={handleDeleteMovie}
                onToggleWatched={handleToggleWatched}
                onToggleFavorite={handleToggleFavorite}
              />
            }
          />
          <Route
            path="/movies/:id"
            element={<MovieDetail
              movies={movieList}
              onToggleWatched={handleToggleWatched}
              onToggleFavorite={handleToggleFavorite}
            />}
          />
          <Route
            path="/favorites"
            element={<Favorites
              movies={movieList.filter(movie => movie.isFavorite)}
              onDeleteMovie={handleDeleteMovie}
              onToggleWatched={handleToggleWatched}
              onToggleFavorite={handleToggleFavorite}
            />}
          />
        </Routes>
      </Container>
    </div>
  );
}

export default App;