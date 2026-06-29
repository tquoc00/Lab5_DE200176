import React from 'react';
import { Carousel, Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function Home() {
  const menuImages = [
    'images/menu-01.jpg',
    'images/menu-02.jpg',
    'images/menu-03.jpg',
    'images/menu-04.jpg',
    'images/menu-05.jpg',
    'images/menu-06.jpg',
  ];

  return (
    <Container className="my-3">
      {/* 1. Carousel Slide matching image2 */}
      <div className="mb-4">
        <Carousel indicators={true} controls={true} interval={3000}>
          <Carousel.Item>
            <img
              className="d-block w-100"
              src="images/slide1.jpg"
              alt="First slide"
              style={{ objectFit: 'cover', maxHeight: '500px' }}
            />
          </Carousel.Item>
          <Carousel.Item>
            <img
              className="d-block w-100"
              src="images/slide2.jpg"
              alt="Second slide"
              style={{ objectFit: 'cover', maxHeight: '500px' }}
            />
          </Carousel.Item>
          <Carousel.Item>
            <img
              className="d-block w-100"
              src="images/slide3.jpg"
              alt="Third slide"
              style={{ objectFit: 'cover', maxHeight: '500px' }}
            />
          </Carousel.Item>
        </Carousel>
      </div>

      {/* 2. Circular menu images matching image2 */}
      <div className="circle-menu-row">
        {menuImages.map((src, idx) => (
          <img
            key={idx}
            src={src}
            alt={`Menu Item ${idx + 1}`}
            className="circle-menu-img"
          />
        ))}
      </div>

      {/* 3. Red heading matching image2 */}
      <h1 className="red-heading">This is Home Page</h1>

      {/* 4. Link elements from React Router to create links to respective pages as required */}
      <div className="mt-4 pt-3 border-top text-muted" style={{ fontSize: '0.9rem' }}>
        <span>Quick Links: </span>
        <Link to="/" className="me-2 text-decoration-none">Home</Link> | 
        <Link to="/about" className="me-2 text-decoration-none ms-2">About</Link> | 
        <Link to="/news" className="me-2 text-decoration-none ms-2">News</Link> | 
        <Link to="/quiz" className="me-2 text-decoration-none ms-2">Quiz</Link> | 
        <Link to="/contact" className="me-2 text-decoration-none ms-2">Contact</Link>
      </div>
    </Container>
  );
}

export default Home;
