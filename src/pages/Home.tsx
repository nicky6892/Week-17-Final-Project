// pages/Home.tsx
// This component serves as the home page of the application.

import React from 'react';
import { Container, Card } from 'react-bootstrap';

const Home = () => {
  return (
    <Container className="text-center mt-5">
      <Card>
        <Card.Body>
          <Card.Title as="h1">Welcome to My Movie Watchlist! 🍿</Card.Title>
          <Card.Text>
            This app allows you to manage a list of movies you want to watch or have already watched.
            Use the nav bar to get started.
          </Card.Text>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default Home;