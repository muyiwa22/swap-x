// 

import React from 'react';
import { Row, Col, Button, Form, InputGroup, Image, Container } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import './footer.css';
import FaceBook from "../assets/facebook.png";
import Instagram from '../assets/instagram.png';
import Twitter from '../assets/group.png';
import { Link } from 'react-router-dom';


const Footer = () => {
  return (
    <footer className='footer'>
      <div className="footer-container mx-auto">
        {/* <div className=''> */}
        <Row xs={1} sm={2} md={4} lg={5} className="footer-cont">
          <Col className="x-swap-circle">
            <div className="w-100">
              <div className="d-flex circle-cont align-items-center justify-content-between">
                <div className="circle rounded-circle border"></div>
                <h1 className="foot-header-text">SwapX</h1>
              </div>
              <div className="footer-text-icon-container my-4">
                <p className="footer-text">
                  Vivamus tristique odio sit amet velit semper, eu posuere turpis interdum.
                  Cras egestas purus
                </p>
                <div className='d-flex'>
                  <Link to={'/'}>
                    <div className='facebook-circle rounded-circle d-flex align-items-center justify-content-center'>
                      <Image src={FaceBook} alt='facebook-img'  />
                    </div>
                   </Link>

                  <Link to={'/'}> 
                  <div className='d-flex align-items-center justify-content-center'>
                    <Image src={Twitter} alt='facebook-img' />
                  </div>
                  </Link>

                  <Link to={'/'}>
                   <div className='instagram d-flex align-items-center justify-content-center'>
                    <Image src={Instagram} alt='facebook-img' />
                    </div>
                 </Link>
                </div>
              </div>
            </div>
          </Col>

          <Col lg={1}>
            <h2 className="company-text">Company</h2>
            <div className="company-list">
              <p><a href="">About us</a></p>
              <p><a href="">Our Team</a></p>
              <p><a href="">Contact us</a></p>
            </div>
          </Col>

          <Col lg={2}>
            <h2 className="company-text">Category</h2>
            <div className="company-list">
              <p><a href="">Mobile Phones</a></p>
              <p><a href="">Phone Accessories</a></p>
              <p><a href="">Furniture and Fittings</a></p>
              <p><a href="">Laptops and Computers</a></p>
              <p><a href="">Video-graph and Photos</a></p>
            </div>
          </Col>

          <Col lg={2} className='support'>
            <h2 className="company-text">Support</h2>
            <div className="company-list">
              <p><a href="">Help</a></p>
              <p><a href="">Privacy Policy</a></p>
              <p><a href="">Help & Support</a></p>
              <p><a href="">Terms & Conditions</a></p>
            </div>
          </Col>

          <Col className="newsletter-cont">
            <h3 className="newsletter">Newsletter</h3>
            
            <div className="newsletter-input my-4 w- justify-content-between d-flex">
                <input
                  type="email"
                  placeholder="Your email"
                  className="newsletter-info border rounded-3"
                  aria-label="Your email"
                  aria-describedby="button-addon2"
                />
                <Button 
                  variant="outline-secondary"
                  id="button-addon2"
                  className="border-0 shadow newsletter-button rounded-3"
                >
                  Subscribe
                </Button>
            </div>

            <p className="newsletter-p">
              Be the first to know when something new happens on Swap X
            </p>
          </Col>
        </Row>        
        </div>

        <div className="footer-bottom mx-auto d-flex justify-content-center align-items-center">
            <div className='footer-bottom-p'>@ 2025 - Designed by&nbsp;<span>Elcore</span> </div>
        </div>
    </footer> 
  );
};
 
export default Footer;