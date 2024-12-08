import ControlledCarousel from './Carousel';

function Home() {
  return (
    <main>

      <section className="carousel-container">
        <ControlledCarousel />
      </section>

      {/* <section className="front">
        <h1 class="title-front">Welcome to Airline Ratings</h1>
        <h3>Find Your Favorite Airlines</h3>
        <a href="/explore">
          <button class="front-button">Airlines</button>
        </a>
      </section> */}

      <section className="explore">
        <h2>✈️ Explore ✈️</h2>
        <section className="gridphoto">
          <a href="/explore" class="linkhome">
            <div class="photo-airlines">Browse Airlines</div>
          </a>
          <a href="/compare" class="linkhome">
            <div class="photo-airports">Compare</div>
          </a>
          <a href="/browse" class="linkhome">
            <div class="photo-cabin">Reviews</div>
          </a>
        </section>
      </section>

      <section className="about">
        <h2>About Airlines Ratings</h2>
        <div className="about-content">
          <div className="about-text">
            <p>
              Our project aims to provide travelers with a comprehensive overview of what to expect before booking a trip with a specific airline. Currently, travelers can select from a wide variety of carriers, each offering varying flight experiences. Key factors—such as flight schedules, costs, seat options, and baggage policies—are typically available, but there are other important aspects of the flying experience that are less visible.
            </p>
          </div>
          <div className="about-media">
            <img src="/img/reviewpic.png" alt="Airlines" class="about-image" />
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;
