// 

// src/components/Navbar.jsx
import React from 'react';
// import Vector from '../asset/Vector.svg'; // adjust path if needed

const Navbar = () => {
  const containerStyle = {
    maxWidth: '100%',
    height: '97px',
    backgroundColor: '#62049C33',
  };

  const iconStyle = {
    width: '15px',
    height: '16.44px',
  };

  return (
    <nav
      className="navbar-containers border d-flex justify-content-between align-items-center px-3"
      style={containerStyle}
      aria-label="Main navigation"
    >
      {/* Logo / Brand */}
      <div className="nav-brand">
        <p className="nav-logo text-dark mb-0">Swap X Logo</p>
      </div>

      {/* Navigation list + CTA */}
      <div className="home-list d-flex align-items-center">
        <ul className="d-flex w-100 h-100 flex-row list-unstyled mb-0 align-items-center justify-content-between">
          <li className="nav-item d-flex align-items-center" style={{ height: '36px' }}>
            <img
            //   src={Vector}
              alt="home icon"
              className="m-2"
              style={iconStyle}
              aria-hidden="true"
            />
            <a href="#" className="text-dark nav-link p-0">
              Home
            </a>
          </li>

          <li className="nav-item">
            <a className="nav-link text-dark" href="#">
              How it works
            </a>
          </li>

          <li className="nav-item">
            <a className="nav-link text-dark" href="#">
              About us
            </a>
          </li>

          <li className="nav-item">
            <a className="nav-link text-dark" href="#">
              Contact us
            </a>
          </li>
        </ul>

        {/* CTA */}
        <button
          className="btn nav-button ms-3"
          type="button"
          style={{ backgroundColor: '#62049C', border: 'none' }}
          onClick={() => {
            // prefer navigation via router in real app (e.g. useHistory / useNavigate)
            window.location.href = '#';
          }}
        >
          <span className="text-white">Get Started</span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;