import React from 'react';
import { Navbar, Nav, Container, Button, Image } from 'react-bootstrap';
import './heroNavbar.css'; // For custom styles
import { NavLink } from 'react-router-dom';
// import { Link } from "react-scroll";
// import { Navbar, Nav } from "react-bootstrap";
import Vector from '../assets/Vector.svg';


const HeroNavbar = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };
  return (
    <div>
      {/* Desktop Navbar */}
      <div className="d-none nav-box d-lg-block w-100">
        <div className="navbar-containers d-flex justify-content-between align-items-center mx-auto" 
                   style={{ height: '97px', }}>
          
          {/* Logo */}
          <div className="nav-logo">
            <span className="text-dark fw-bold fs-4">Swap X Logo</span>
          </div>

          {/* Navigation Items and Button */}
          <div className="d-flex nav-list align-items-center justify-content-between">
            {/* Navigation Links */}
            <Nav className="nav-text-list justify-content-between">
              <Nav.Item className="d-flex align-items-center">
                <Image 
                  src={Vector} 
                  alt="Home icon"
                  className="me-2" 
                  style={{ width: '15px', height: '16.44px' }} 
                />
                <NavLink to="/" className="nav-text px-2">Home</NavLink>
              </Nav.Item>
              
              <Nav className="nav-items">
                {/* <NavLink to="works" ></NavLink> */}
                {/* <Navigate /> */}
                <NavLink onClick={() => scrollToSection('howItWork')} className="nav-text px-2">How it works</NavLink>
              </Nav>
              
              <Nav className="nav-items">
                <NavLink to="/aboutUs"  className="nav-text px-2">About us</NavLink>
              </Nav>
              
              <Nav className="nav-items">
                <NavLink to="/contactUs" className="nav-text px-2">Contact us</NavLink>
              </Nav>
            </Nav>

            {/* Get Started Button */}
            <Button 
              variant="primary" 
              className="nav-button"
              style={{ backgroundColor: '#62049C', borderColor: '#62049C' }}
            >
              Get Started
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Navbar */}
      <div className="d-lg-none">
        <Navbar 
          expand="lg" 
          style={{ backgroundColor: '#62049C33' }}
          className="w-100"
        >
          <Container fluid>
            {/* Brand */}
            <Navbar.Brand href="#" className="text-dark fw-bold">
              Swap X Logo
            </Navbar.Brand>

            {/* Toggle Button */}
            <Navbar.Toggle 
              aria-controls="mobile-navbar-nav"
              style={{ borderColor: '#62049C' }}
            />

            {/* Collapsible Content */}
            <Navbar.Collapse 
              id="mobile-navbar-nav"
              style={{ backgroundColor: '#62049C33', zIndex: 1 }}
            >
              <Nav className="me-auto flex-column pt-3 pb-3" style={{ minHeight: '400px' }}>
                <Nav.Item className="d-flex align-items-center mb-3 mx-auto">
                  {/* <img 
                    src={Vector} 
                    alt="Home icon"
                    className="me-2" 
                    style={{ width: '15px', height: '16.44px' }} 
                  /> */}
                </Nav.Item>
                 <NavLink to="/" className="nav-text mb-3">Home</NavLink>

                 <NavLink to="/" className="nav-text mb-3">How it works</NavLink>

                 <NavLink to="/aboutUs"  className="nav-text mb-3">About us</NavLink>

                 <NavLink to="/contactUs" className="nav-text mb-3">Contact us</NavLink>
                
                <Nav.Item className="mb-3">
                  <Button 
                    variant="primary" 
                    className="w-100"
                    style={{ backgroundColor: '#62049C', borderColor: '#62049C' }}
                  >
                    Get Started
                  </Button>
                </Nav.Item>
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>
      </div>
    </div>
  );
};

export default HeroNavbar;