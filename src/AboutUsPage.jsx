import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import './AboutUsPage.css'
import HeroNavbar from './component/heroNavbar';
import Footer from './component/footer';
import Background from '../src/assets/business-team-watching-discussing-project-presentation 1.png';
import {Image} from 'react-bootstrap';

const AboutUsPage = () => {
  return (
    <div className='main-container'>
        <HeroNavbar />
     
     <div className='division'></div>
      
      {/* About Us Section */}
      <section className="about-us-container">
        <Image src={Background} alt="Background" fluid className='position-absolute background-contact'/>
        <Container className="position-relative about-us-content mx-auto">
          <Row>
            <Col className='mx-auto'>
              <h1 className="about-header pt-5 ">About us</h1>
              <p className="about-p mt-2 text-white">
                Swap X was born out of a simple idea — bring back the power of exchange, but make it digital. In a world driven by money, we believe in the timeless 
                value of trade by barter: exchanging what you have for what you need, without breaking the bank.
              </p>

              <p className="about-p mt-4 text-white">
                We're a community-powered platform that connects people looking to trade 
                goods and services in a safe, transparent, and cashless way. Whether you're decluttering, saving money, or just love the thrill of a good swap — Swap X is here 
                to make it easier than ever.
              </p>
            </Col>
          </Row>
        </Container>
      </section>

      <img src="./asset/image 637.png" alt="" className="position-absolute mission-arrow" />
      
      {/* Our Mission Section */}
      <section className="position-relative our-mission-container mx-auto">
        <Container className="our-mission">
          <Row>
            <Col>
              <h1 className="our-mission-header">
                <span className="our-mission pe-3">Our</span>Mission
              </h1>
              <p className="our-mission-p mt-2">
                Swap X was born out of a simple idea — bring back the power of exchange, but make it digital. In a world driven by money, we believe in the timeless 
                value of trade by barter: exchanging what you have for what you need, without breaking the bank.
              </p>

              <p className="our-mission-p mt-4">
                We're a community-powered platform that connects people looking to trade goods and services in a safe, transparent, and cashless way. Whether you're decluttering,
                saving money, or just love the thrill of a good swap — Swap X is here to make it easier than ever.
              </p>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Our Vision Section */}
      <section className="our-vision-container mx-auto">
        <Container>
          <Row>
            <Col>
              <h1 className="our-mission-header">
                <span className="our-mission pe-3">Our</span>Vision
              </h1>
              <p className="our-mission-p mt-2">
                To become the most trusted barter-based platform in Africa — where everyday people can trade freely, fairly, and securely.
              </p>
            </Col>
          </Row>
        </Container>
      </section>
      <div className='foot mx-auto'>
          <Footer />
      </div>
     
    </div>
  );
};

export default AboutUsPage;