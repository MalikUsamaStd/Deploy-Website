import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { NavLink } from 'react-router-dom';
import "./Header.css";

export const Header = () => {
  return (
    <>
      <Navbar bg="dark" expand="lg" variant="dark" className="custom-navbar shadow-sm">
        <Container>
          {/* Brand Logo */}
          <Navbar.Brand as={NavLink} to="/" className="brand-logo">
            🎬 MyMovies
          </Navbar.Brand>

          {/* Collapsible Toggle for Mobile */}
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto nav-links">
              <NavLink to="/" className="nav-item">Home</NavLink>
              <NavLink to="/about" className="nav-item">About</NavLink>
              <NavLink to="/movie" className="nav-item">Movies</NavLink>
              <NavLink to="/contact" className="nav-item">Contact Us</NavLink>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </>
  );
};
