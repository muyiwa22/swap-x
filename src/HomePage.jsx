import "./HomePage.css";
// import "./home.css";
import Footer from './component/footer';
import HeroNavbar from "./component/heroNavbar";
import Bg from '../src/assets/bg.svg';
import Phone from  '../src/assets/phone.png';
import CircleImg from '../src/assets/change_circle.svg';
import Save from '../src/assets/save.svg';
import Inclusive from '../src/assets/all_inclusive.svg';
import Exchange from '../src/assets/partner_exchange.svg';
import UserSay from '../src/assets/user say.png';
import BackGroundRing from '../src/assets/BACKGROUND (1).svg';
import ReduceImage from '../src/assets/image 8.png'
import SaveMoneyImage from '../src/assets/save.png';
import BuildCommunity from '../src/assets/image 10.png';
import FaitImage from '../src/assets/image 11.png';
import Clouds from '../src/assets/image 611.png';
import PhoneHands from '../src/assets/image-615.png';
import Egg from '../src/assets/image 613.png';
import ExchangeX from '../src/assets/image 614.png';
import TradeByBarterImg from '../src/assets/trade-by-barter.png';
import StarsImg from '../src/assets/stars.png';
import LadyImg from '../src/assets/image 616.png';
import LadyWithBagImg from'../src/assets/image 617.png';
import GuyImg from '../src/assets/image 618.png';
import MarkIcon from '../src/assets/image 620.png';
import GiftPackageImg from '../src/assets/image 619.png';
import User1 from '../src/assets/Ellipse 43.png';
import User2 from '../src/assets/Ellipse 43 (1).png';
import User3 from '../src/assets/Ellipse 43 (2).png';
import User4 from '../src/assets/Ellipse 43 (3).png';
import CheckMark from '../src/assets/cheakmark.png';
import Iphone from '../src/assets/iphone.png';
import ExChange from '../src/assets/exchange.png';
import BigPhone from '../src/assets/big-phone.png';
import Handsome from '../src/assets/handsome-smiling.png';
// import Logo from './assets/Logo.png';
// import { Link } from "react-scroll";

import { 
  Container, 
  Row, 
  Col, 
  Card, 
  Button, 
  Form, 
  InputGroup,
  Image,
  NavLink
} from 'react-bootstrap';

const HomePage = () => {
  return (
    <div className="home-page">
      
      {/* Hero Section */}
      <HeroNavbar />
      <Container fluid className="smart-section overflow-hidden">
        <div className="smarter-container d-lg-block d-md-flex-column mx-auto">
          <Row className="row-cols-1 row-cols-md-2 g-4">
            <Col lg={6} className="">
              <div className="mobile-header-cont">
                <Card.Body>
                  <h1 className="trade-header position-relative">
                    Trade <span style={{ color: '#62049C' }}>Smarter</span>, Live Better — Welcome to Swap X
                    <Image 
                      src={Bg} 
                      className="position-absolute trade-header-img" 
                      alt="" 
                    />
                  </h1>
                  <p className="trade-p">
                    Exchange your unused items for what you truly need. No money required, just value for value.
                  </p>
                </Card.Body>

                <button class="trade-button text-center rounded-4 text-white border-0">
                    <a href="" alt="" class="text-center text-white">Get started for Free</a> 
                </button>
             
              </div>
            </Col>

            <Col lg={6} className="d-flex align-items-center">
              <Image 
                src={Phone} 
                alt="" 
                className="swap-md-image rounded-5" 
                fluid 
              />
            </Col>
          </Row>
        </div>

        {/* Sustain, Save, Swap and Connect Container */}
        <Container 
          className="main-swap-container my-lg-5 my-md-4 my-sm-5 d-flex align-items-center justify-content-evenly " 
        >
          <Row className="row-cols-1 row-cols-lg-4 row-cols-md-2 d-flex justify-content-evenly main-swap-row w-100">
            <Col className="swap-x-card d-flex align-items-center shadow-sm border">
              <div className="border-0 d-flex align-items-center justify-content-evenly ">
                <Image 
                  src={CircleImg} 
                  alt="image" 
                  className="trade-image" 
                  style={{ width: '65.3px', height: '50.3px' }} 
                />
                <div className="swap-x-text ps-sm-2">
                  <h2 className="content-header">Swap</h2>
                  <p className="content-p" style={{ lineHeight: '110%' }}>
                    Give what you have. Get what you need.
                  </p>
                </div>
              </div>
            </Col>

            <Col className="swap-x-card d-flex align-items-center shadow-sm border">
              <div className="border-0 d-flex align-items-center justify-content-evenly">
                <Image 
                  src={Save} 
                  alt="save" 
                  className="trade-image" 
                  style={{ width: '38px', height: '36px' }} 
                />
                <div className="swap-x-text">
                  <h2 className="content-header">Save</h2>
                  <p className="content-p" style={{ lineHeight: '110%' }}>
                    No cash? No problem. Barter your way through life.
                  </p>
                </div>
              </div>
            </Col>

            <Col className="swap-x-card d-flex align-items-center shadow-sm border">
              <div className="border-0 d-flex align-items-center justify-content-evenly">
                <Image 
                  src={Inclusive} 
                  className="trade-image" 
                  alt="sustain" 
                  style={{ width: '50.3px', height: '50.3px' }} 
                />
                <div className="swap-x-text">
                  <h2 className="content-header">Sustain</h2>
                  <p className="content-p" style={{ lineHeight: '110%' }}>
                    Reduce waste. Reuse value. Rethink consumption.
                  </p>
                </div>
              </div>
            </Col>

            <Col className="swap-x-card d-flex align-items-center shadow-sm border">
              <div className="border-0 d-flex align-items-center justify-content-evenly">
                <Image 
                  src={Exchange} 
                  alt="" 
                  className="trade-image" 
                  style={{ width: '50.3px', height: '50.3px' }} 
                />
                <div className="swap-x-text">
                  <h2 className="content-header">Connect</h2>
                  <p className="content-p" style={{ lineHeight: '110%' }}>
                    Meet real people. Trade real value. Build real trust.
                  </p>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </Container>

      {/* Why Swap X Container */}
      <Container fluid className="mobile-container">
        <Image 
          src={BackGroundRing} 
          alt="" 
          className="position-absolute background-ring" 
        />
        <div className="group-swap mx-auto align-items-center d-flex">
          Why<span>Swap X?</span>
        </div>
        
        <div className="xl-screen mx-auto">
          <Row className="row-cols-1 row-cols-xl-4 row-cols-lg-2 mx-auto xl-screen-row">
            <Col xl={8} className="align-items-center d-flex mx-auto card-png">
              <div className="align-items-center h-100 pt-4 mx-auto">
                <Image 
                  variant="top" 
                  src={ReduceImage} 
                  className="d-flex align-items-center mx-auto"
                  alt="..." 
                  style={{ width: '187px', height: '111px' }} 
                />
                <div className="">
                  <h2 className="card-title text-center mt-md-3 pt-3 pb-2">Reduce Waste</h2>
                  <p className="card-text text-center mt-md-2"> 
                    • Turn your unused items into something useful, while promoting sustainability.
                  </p>
                </div>
              </div>   
            </Col>

            <Col xl={3} className="align-items-center d-flex mx-auto card-png">
              <div className="align-items-center h-100 pt-4 mx-auto">
                <Image 
                  variant="top" 
                  className="d-flex align-items-center mx-auto"
                  src={SaveMoneyImage} 
                  style={{ width: '111.96236419677734px', height: '120.90966796875px' }} 
                  alt="..." 
                />
                <div>
                  <h2 className="card-title text-center mt-md-3 pt-3 pb-2">Save Money</h2>
                  <p className="card-text text-center mt-md-2" style={{ width: '254.18212890625px' }}>
                    • Get what you need without spending cash — no payments, just fair trade.
                  </p>
                </div>
              </div>
            </Col>

            <Col xl={3} className="align-items-center d-flex mx-auto card-png">
              <div className="align-items-center h-100 pt-4 mx-auto">
                <Image
                  variant="top" 
                  className="d-flex align-items-center mx-auto"
                  src={BuildCommunity} 
                  alt="..." 
                  style={{ width: '141px', height: '106px' }} 
                />
                <div>
                  <h2 className="card-title text-center mt-md-3 pt-3 pb-2">Build Community</h2>
                  <p className="card-text text-center mt-md-2">
                    • Connect with others in your city, promote sharing and mutual benefit.
                  </p>
                </div>
              </div>
            </Col>

            <Col xl={3} className="align-items-center mx-auto card-png">
              <div className="h-100 pt-4 mx-auto">
                <Image
                className="d-flex align-items-center mx-auto"
                  variant="top" 
                  src={FaitImage}
                  alt="..." 
                  style={{ width: '152px', height: '99px' }} 
                />
                <div style={{ paddingLeft: '12px !important' }}>
                  <h2 className="card-title text-center mt-md-3 pt-3 pb-2">Fair & Transparent Deals</h2>
                  <p className="card-text text-center mt-md-2 my-sm-3">
                    • Every swap is mutual and monitored. No hidden fees, just honest exchange based on real needs.
                  </p>
                </div>
              </div>
            </Col>
          </Row>
        </div>  
      </Container>

      {/* How It Works Container */}
             <div className="how-it-works-container mx-auto">
        <h2 id="howItWork" className="how-it-works d-flex align-items-center">
          How It Works
        </h2>

        <div className="card-two d-flex justify-content-evenly align-items-center">
          <Image src={Clouds} alt="" className="upload" />
          <div className="card-body-two">
            <h2 className="card-title-two py-2">Upload Your Item</h2>
            <h3 className="card-title-three">Snap it. Describe it. Post it.</h3>
            <p className="card-text-p" style={{ color: '#424242' }}>
              Upload a clear photo and a short description of the item you want to swap—whether 
              it's a gadget, furniture, fashion piece, or household item. Let the world know 
              what you've got!
            </p>
          </div>
        </div>
         
        <div className="card-two d-flex justify-content-evenly align-items-center position-relative">
           <Image
                className="special"
                  src={Egg}
                  alt="..."  
                />
          <div className="card-body-two">
            <h2 className="card-title-two py-2">Special title treatment</h2>
            <h3 className="card-title-three">Search. Connect. Propose a trade.</h3>
            <p className="card-text-p">
              Explore a growing list of items posted by others. If you spot something you like, simply 
              request a trade and let the owner know what you're offering in return.
            </p>
          </div>
              <Image
                className="phone-handshake position-absolute"
                  src={PhoneHands}
                  alt="..."  
                />
        </div>

        <div className="card-two d-flex justify-content-evenly align-items-center">
            <Image
                className="d-flex align-items-center mx-auto smile-swap "
                  variant="top" 
                  src={ExchangeX}
                  alt="..."  
                />
          <div className="card-body-two">
            <h2 className="card-title-two py-2">Swap & Smile</h2>
            <h3 className="card-title-three">Meet up. Exchange. Enjoy.</h3>
            <p className="card-text-p">
              Once you both agree, meet at a safe location, exchange your 
              items, and walk away happy—no money needed, just mutual satisfaction.
            </p>
          </div>
        </div>

        <div className="pro-tips">
          <h3 className="d-flex align-items-end px-3">Pro Tips for Swapping Smart</h3>
          <div className="px-3 to-be-honest">
            <h4>• Be honest in your item descriptions.</h4>
            <h4>• Use clear, high-quality photos.</h4>
            <h4>• Always meet in safe, public places.</h4>
            <h4>• Rate your experience to help others know who to trust.</h4>
          </div>
        </div>
      </div>

      {/* Trade by Barter Section */}
      <Container fluid className="trade-by-barter position-relative mt-4">
        <Image src={TradeByBarterImg} alt="" className="w-100 barter-bg" />
        <div className="w-100 position-absolute top-0">
          <div className="mx-auto mt-4 text-center" style={{ height: '64px' }}>
            <h2 className="barter-text-header text-white">Why Trade by Barter?</h2>
            <p className="text-white barter-text-p">In uncertain economic times, bartering is resilience. It promotes:</p>
          </div>

          <Row className="row-cols-1 row-cols-xl-4 row-cols-lg-1 d-flex why-tra-cont">
            <Image src={StarsImg} alt="" className="image-stars position-absolute top-0" />
            <Col className="d-flex image616-box">
              <Image src={LadyImg} alt="" className="image616" />
              <h5 className="image616-text">Financial flexibility</h5>
            </Col>

            <Col className="d-flex image617-box position-relative">
              <Image src={LadyWithBagImg} alt="" className="image617" />
              <h5 className="image617-text">Sustainable consumer habits</h5>
            </Col>
            
            <Col className="image618-box d-flex">
              <Image src={GuyImg} alt="" className="image618" />
              <h5 className="image618-text position-absolute">Community-driven commerce</h5>
            </Col> 
          </Row>
        </div>    
      </Container>

      {/* Benefits for User and what users are saying section */}
      <div fluid className="position-relative ben-con overflow-hidden" style={{ backgroundColor: '#FBFBFB' }}>
        <div className="user-bg-say position-absolute w-100">
          <Image 
            src={UserSay} 
            alt="" 
            className="user-says-bg" 
              // style={{ zIndex: 0 }} 
          />
        </div>

        <div className="benefit-container mx-auto">
          <Row>
            <Col lg={8} md={12} className="ben-text">
              <h1 className="benefit-text-head">Benefits for Users</h1>
              <ul className="benefit-list">
                <li>
                  <Image src={MarkIcon} alt="" className="" />&nbsp;
                  Avoid unnecessary spending
                </li>
                <li>
                  <Image src={MarkIcon} alt="" />&nbsp;
                  Declutter your home and gain value
                </li>
                <li>
                  <Image src={MarkIcon} alt="" />&nbsp;
                  Access a trustworthy, local exchange network
                </li>
                <li>
                  <Image src={MarkIcon} alt="" />&nbsp;
                  Build meaningful connections
                </li>
                <li>
                  <Image src={MarkIcon} alt="" />&nbsp;
                  Fair, peer-to-peer value exchange
                </li>
              </ul>
            </Col>

            <Col lg={3} className="d-flex mt-lg-5 benefit-icon">
              <Image src={GiftPackageImg} alt="" className="benefit-image mx-auto" />
            </Col>
          </Row>   
        </div>

               {/* What other user are saying Section */}
        <div className="other-user mx-auto mb-md-5">
          <h1 className="other-users-text mx-auto text-center my-4">What other users are saying</h1>
          <Row className="row-cols-1 row-cols-md-2 g-5">
            <Col lg={6} style={{ zIndex: 1 }}>
              <div className="d-flex user-container shadow align-items-center justify-content-evenly">
                <Image variant="top" src={User1} alt="..."  className="users" />
                <div className="user-card-body">
                  <h2 className="user-card-title">Emeka Joel</h2>
                  <p className="user-card-text">
                    Swap X is by far one of the most amazing thing I've experienced
                    in very long time. I can now swap my unused devices and get something
                    better in a fair deal
                  </p>
                </div>
              </div>
            </Col>

            <Col lg={6} style={{ zIndex: 1 }}>
              <div className="d-flex user-container shadow align-items-center justify-content-evenly">
                <Image variant="top" src={User2} alt="..." className="users"/>
                <div className="user-card-body">
                  <h2 className="user-card-title">Newman Joy</h2>
                  <p className="user-card-text">
                    Swap X is by far one of the most amazing thing I've experienced in very long time.
                    I can now swap my unused devices and get something better in a fair deal
                  </p>
                </div>
              </div>
            </Col>

            <Col lg={6} style={{ zIndex: 1 }}>
              <div className="d-flex user-container shadow align-items-center justify-content-evenly">
                <Image variant="top" src={User3} alt="..." className="users"/>
                <div className="user-card-body">
                  <h2 className="user-card-title">Aliya Hassan</h2>
                  <p className="user-card-text">
                    Swap X is by far one of the most amazing thing I've experienced in very long time.
                    I can now swap my unused devices and get something better in a fair deal
                  </p>
                </div>
              </div>
            </Col>

            <Col lg={6} style={{ zIndex: 1 }} className="card-last">
              <div className="d-flex user-container shadow align-items-center justify-content-evenly">
                <Image variant="top" src={User4} alt="..." className="users"/>
                <div className="user-card-body">
                  <h2 className="user-card-title">Card title</h2>
                  <p className="user-card-text">
                    Swap X is by far one of the most amazing thing I've experienced in very long time.
                    I can now swap my unused devices and get something better in a fair deal
                  </p>
                </div>
              </div>
            </Col>
          </Row>
        </div>
      </div>

      {/* Be the first to get new updates about Swap X */}
      <Container fluid className="new-update-maintainer my-5"  style={{ backgroundColor: '#FBFBFB' }}>
        <div className="new-update d-flex flex-column align-items-center mx-auto">
          <h1 className="new-update-header-text">Be the first to get new updates about Swap X</h1>
          <p className="new-update-p">
            Sign up for our newsletters and stay updated with current happenings
            and brand new features as they unfold
          </p>
             {/* Update swap input */}
          <InputGroup className="mb-3 swap-x-input rounded-pill shadow">
            <input
              type="text" 
              className="input-info  border-0 rounded-start-pill position-absolute" 
              placeholder="Enter your email" 
              aria-label=""
            />
            <Button 
              className="btn border-0 input-info-button position-relative rounded-pill" 
              type="button"
            >
              Subscribe
            </Button>
          </InputGroup>

          <p className="new-update-pp mt-4">
            <Image src={CheckMark} alt="checkmark" className="check-mark" /> &nbsp;
            It's 100% free and we will never send more than one email per month
          </p>
        </div>

        <Container fluid className="mt-5">
          <div className="new-update-img-container mx-auto rounded-4">
            <Row className="row-cols-1 row-cols-lg-5 g-4 position-relative">
              <Col>
                <div className="card-update-cont">
                  {/* <div className="card-body-update w-100 border border-danger"> */}
                    <h2 className="card-update-title position-absolute">
                      Ready to start Swapping?
                    </h2>
                    <Image src={Bg} className="element-update" alt="..." />
                    <p className="update-text-p">
                      Join thousands already redefining how we exchange value.
                    </p>
                    <Button 
                      className="btn update-button border-0 d-flex shadow rounded-pill bg-white py-3 px-4" 
                      type="button"
                    >
                      Get started for free
                    </Button>
                  {/* </div> */}
                </div>
              </Col>

              <Col className="iphone position-absolute">
                <Image src={Iphone}  alt="..." />
              </Col>
                
              <Col className="exchange position-absolute">
                <Image src={ExChange} className="" alt="..."/>
              </Col>
              
              <Col className="big-phone position-absolute">
                <Image src={BigPhone} alt="..." />
              </Col>

              <Col >
                <Image src={Handsome} alt="..." className="handsome-smile position-absolute"/>
              </Col>
            </Row>
          </div>
        </Container>
      </Container>
      <Footer />
    </div>
  )
}

export default HomePage;