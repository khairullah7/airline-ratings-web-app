import React, { useState } from 'react';
import { Carousel } from 'react-bootstrap';

function ControlledCarousel() {
  const [index, setIndex] = useState(0);

  const handleSelect = (selectedIndex, e) => {
    setIndex(selectedIndex);
  };

  return (
    <Carousel activeIndex={index} onSelect={handleSelect} interval={null}>
      
      {/* Browse Airlines Slide */}
      <Carousel.Item>
        <a href="/explore" style={{ display: 'block' }}>
          <img
            className="d-block w-100"
            src="/img/airlines.jpeg"
            alt="Browse Airlines"
          />
          <Carousel.Caption>
            <h3>Browse Airlines</h3>
          </Carousel.Caption>
        </a>
      </Carousel.Item>

      {/* Compare Slide */}
      <Carousel.Item>
        <a href="/compare" style={{ display: 'block' }}>
          <img
            className="d-block w-100"
            src="/img/airports.jpg"
            alt="Compare"
          />
          <Carousel.Caption>
            <h3>Compare</h3>
          </Carousel.Caption>
        </a>
      </Carousel.Item>

      {/* Reviews Slide */}
      <Carousel.Item>
        <a href="/browse" style={{ display: 'block' }}>
          <img
            className="d-block w-100"
            src="/img/cabin.jpeg"
            alt="Reviews"
          />
          <Carousel.Caption>
            <h3>Reviews</h3>
          </Carousel.Caption>
        </a>
      </Carousel.Item>

    </Carousel>
  );
}

export default ControlledCarousel;
