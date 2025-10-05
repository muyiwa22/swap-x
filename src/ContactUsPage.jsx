// import React from 'react';
import HeroNavbar from './component/heroNavbar';
import Footer from './component/footer';
import './ContactUsPage.css';
import PhoneCall from './assets/phone-call.png';
import TelePhone from './assets/image 639.png';
import EmailImg from './assets/image 640.png';
import TelePhoneCard from './assets/image 638.png';
import Background from './assets/Subtract (1).png';


import { 
  Navbar, 
  Nav, 
  Container, 
  Row, 
  Col, 
  Card, 
  Form, 
  Button,
  Image
} from 'react-bootstrap';

const ContactUs = () => {
  return (
    <div className='main-container'>
      <HeroNavbar />
      {/* Contact Us Section */}
      <section className="contact-us-container">
             <Image 
              src={Background} 
              alt="phone-call" 
              className="contact-us position-absolute" 
            />
        <Container className="position-relative">
          <h1 className="about-header pt-5">Contact us</h1>
          <p className="about-p mt-2 text-white">
            Have questions, suggestions, or need support? We'd love to hear from you!
            Whether you're curious about how Swap X works, need help with a trade, or 
            want to partner with us, our team is here to assist you. Reach out through 
            any of the channels below—we'll respond as quickly as possible.
          </p>
          <div className="phone-call-box position-absolute rounded-circle align-items-center">
            <Image 
              src={PhoneCall} 
              alt="phone-call" 
              className="phone-call position-absolute" 
            />
          </div>
        </Container>
     </section>

      <div className="curves-top position-absolute">
        <h2 className="text-center text-white pt-4">+234 XXX XXX XXXX</h2>
      </div>

      <Image 
        src={TelePhone}
        alt="" 
        className="position-absolute telephone" 
      />

      {/* Email-us and call-us container */}
      <section className="mt-5 position-relative unknown">
          <Row className="row-cols-1 row-cols-lg-2 email-call-container justify-content-between mx-auto">
            <Col className="col-contact-box ps-0">
              <Card className="contact-box rounded-4 d-flex align-items-center">
                <Image 
                  src={EmailImg} 
                  className="email-icon mt-4" 
                  alt="Email icon" 
                />
                <Card.Body className="my-3">
                  <Card.Title className="text-center contact-icon-header">Email us</Card.Title>
                  <Card.Text className="text-center contact-icon-p">support@swapx.com</Card.Text>
                </Card.Body>
              </Card>
            </Col>

            <Col className="col-contact-box ps-0">
              <Card className="contact-box rounded-4 d-flex align-items-center">
                <Image 
                  src={TelePhoneCard} 
                  className="phone-call-icon mt-4" 
                  alt="Phone icon" 
                />
                <Card.Body className="my-3">
                  <Card.Title className="text-center contact-icon-header">Call Us</Card.Title>
                  <Card.Text className="text-center contact-icon-p">+234 XXX XXX XXXX</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          <p className="text-center contact-p mt-5">
            Or simply fill out the form below and we'll get back to you!
          </p>

          {/* Form container */}
          <Form className="form mx-auto my-4">
            {/* Input for FirstName and Email */}
            <Row className="info-input-contactUs">
              <Col md={12} className="firstName-container">
                <Form.Control
                  type="text"
                  className="first-name-data rounded-3"
                  placeholder="Full Name"
                />
              </Col>

              <Col md={12} className="email-container">
                <Form.Control
                  type="email"
                  className="email-data rounded-3"
                  placeholder="Email"
                />
              </Col>
            </Row>

            <Row className="mt-4">
              <Col>
                <Form.Control
                  as="textarea"
                  rows={4}
                  className="form-massage rounded-3"
                  placeholder="Message"
                />
              </Col>
            </Row>

            <div className="text-center mt-4">
              <Button 
                type="submit" 
                className="form-button-send rounded-3 border-0"
                variant="primary"
              >
                Send
              </Button>
            </div>
          </Form>
      </section>
      <Footer />
    </div>
  );
};

export default ContactUs;