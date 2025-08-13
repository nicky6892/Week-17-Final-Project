// components/Header.tsx
// This component provides a consistent navigation bar for the entire application.

import React, { useState } from 'react';
// The Link component from react-router-dom is used for client-side navigation.
import { Link } from 'react-router-dom';
// React Bootstrap components for the navigation bar layout.
import { Navbar, Nav, Container } from 'react-bootstrap';

const Header = () => {
  // State to manage whether the navbar is expanded or collapsed
  const [isNavExpanded, setIsNavExpanded] = useState(false);

  return (
    <Navbar
      bg="dark"
      variant="dark"
      expand="lg"
      // Binds the expanded state to the Navbar
      expanded={isNavExpanded}
      // Toggles the state when the hamburger icon is clicked
      onToggle={() => setIsNavExpanded(!isNavExpanded)}
    >
      <Container fluid>
        <div className="d-flex w-100 justify-content-between align-items-center">
          <div className="d-flex justify-content-center w-100">
            <Navbar.Brand as={Link} to="/">My Movie Watchlist</Navbar.Brand>
          </div>
          {/*
            The Navbar.Toggle remains here. The onToggle prop on the main Navbar
            will handle clicking the hamburger icon.
          */}
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
        </div>
        
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="mx-auto">
            <Nav.Link
              as={Link}
              to="/"
              // Closes the navbar when a link is clicked
              onClick={() => setIsNavExpanded(false)}
            >
              Home
            </Nav.Link>
            <Nav.Link
              as={Link}
              to="/movies"
              onClick={() => setIsNavExpanded(false)}
            >
              Movies
            </Nav.Link>
            <Nav.Link
              as={Link}
              to="/favorites"
              onClick={() => setIsNavExpanded(false)}
            >
              My Favorites
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;