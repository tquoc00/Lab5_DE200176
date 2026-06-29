import React from 'react';
import { NavLink } from 'react-router-dom';
import { Container } from 'react-bootstrap';

function Header() {
  return (
    <nav className="custom-navbar">
      <Container>
        <ul className="custom-nav-links">
          <li>
            <NavLink 
              to="/" 
              className={({ isActive }) => `custom-nav-link ${isActive ? 'active' : ''}`}
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink 
              to="/about" 
              className={({ isActive }) => `custom-nav-link ${isActive ? 'active' : ''}`}
            >
              About
            </NavLink>
          </li>
          <li>
            <NavLink 
              to="/news" 
              className={({ isActive }) => `custom-nav-link ${isActive ? 'active' : ''}`}
            >
              News
            </NavLink>
          </li>
          <li>
            <NavLink 
              to="/quiz" 
              className={({ isActive }) => `custom-nav-link ${isActive ? 'active' : ''}`}
            >
              Quiz
            </NavLink>
          </li>
          <li>
            <NavLink 
              to="/contact" 
              className={({ isActive }) => `custom-nav-link ${isActive ? 'active' : ''}`}
            >
              Contact
            </NavLink>
          </li>
        </ul>
      </Container>
    </nav>
  );
}

export default Header;
