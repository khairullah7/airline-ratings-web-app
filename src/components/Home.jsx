import React from 'react';
import ControlledCarousel from './Carousel';

function Home() {
  return (
    <main>
      <section className="front">
        <h1 className="title-front">Welcome to Airline Ratings</h1>
        <h3><i>Find Your Favorite Airlines</i></h3>
      </section>

      <hr className="section-divider" />
        
      <section className="carousel-container">
        <ControlledCarousel />
      </section>

      {/* <section className="explore">
        <h2>✈️ Explore ✈️</h2>
        <section className="gridphoto">
          <a href="/explore" className="linkhome">
            <div className="photo-airlines">Browse Airlines</div>
          </a>
          <a href="/compare" className="linkhome">
            <div className="photo-airports">Compare</div>
          </a>
          <a href="/browse" className="linkhome">
            <div className="photo-cabin">Reviews</div>
          </a>
        </section>
      </section> */}

      <section className="about">
        <h2>About Airline Ratings</h2>
        <div className="about-content">
          <div className="about-text">
            <p>
              Our project aims to provide travelers with a comprehensive overview 
              of what to expect before booking a trip with a specific airline. 
              Currently, travelers can select from a wide variety of carriers, each 
              offering varying flight experiences. Key factors—such as flight 
              schedules, costs, seat options, and baggage policies—are typically 
              available, but there are other important aspects of the flying 
              experience that are less visible.
            </p>
          </div>
          <div className="about-media">
            <img src="/img/reviewpic.png" alt="Airlines" className="about-image" />
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;
