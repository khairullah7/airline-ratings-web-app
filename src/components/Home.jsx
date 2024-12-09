import React from 'react';
import ControlledCarousel from './Carousel';
import Questions from './Questions';

function Home() {
  const faqs = [
    { question: "What is Airline Ratings?", answer: "Airline Ratings provides reviews for airlines worldwide." },
    { question: "How do I use this website?", answer: "Browse ratings and testimonials to find the best airline for your needs." },
    { question: "Can I leave a review for an airline?", answer: "Yes! You can submit reviews in the Upload Reviews tab." },
    { question: "How do you rate airlines?", answer: "Ratings are based on multiple factors, including customer feedback and service quality." },
  ];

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

      <section className="about">
        <h2 id="about-title">About Airline Ratings</h2>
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

      <section className="testimonials">
        <h2>What Our Airline Raters Say</h2>
        <div className="testimonials-grid">
          <div className="testimonial-box">
            <p>"Airline Ratings helped me find the perfect airline for my trip! Highly recommend."</p>
            <span>- Mo K.</span>
          </div>
          <div className="testimonial-box">
            <p>"I loved how easy it was to compare airlines. Great platform!"</p>
            <span>- Josh L.</span>
          </div>
          <div className="testimonial-box">
            <p>"The reviews gave me all the info I needed for a smooth journey."</p>
            <span>- Amogh D.</span>
          </div>
          <div className="testimonial-box">
            <p>"A must-use tool for anyone who flies regularly!"</p>
            <span>- Josh A.</span>
          </div>
        </div>
      </section>

      <section className="questions-section">
        <Questions faqs={faqs} />
      </section>
    </main>
  );
}

export default Home;
