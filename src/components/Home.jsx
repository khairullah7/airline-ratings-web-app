function Home() {
    return (
      <main>
        <section className="front">
          <h1 id="title-front">Welcome to Airlines Rating</h1>
          <h3>Find Your Favorite Airlines</h3>
          <a href="/explore">
            <button id="front-button">Airlines</button>
          </a>
        </section>
  
        <section className="explore">
          <h2>✈️ Explore ✈️</h2>
          <section className="gridphoto">
            <div id="one">Browse Airlines</div>
            <div id="two">Compare</div>
            <div id="three">Reviews</div>
          </section>
        </section>
  
        <section className="about">
          <h2>About Airlines Ratings </h2>
          <p>
          Our project aims to provide travelers with a comprehensive overview of what to expect before booking a trip with a specific airline. Currently, travelers can select from a wide variety of carriers, each offering varying flight experiences. Key factors—such as flight schedules, costs, seat options, and baggage policies—are typically available, but there are other important aspects of the flying experience that are less visible.
          </p>
        </section>
      </main>
    );
  }
  
  export default Home;
  