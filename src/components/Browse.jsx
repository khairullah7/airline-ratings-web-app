function Browse() {
    const reviews = [
      {
        airline: "American Airlines",
        cabinCrew: "★★★★☆",
        meals: "★★★☆☆",
        seatComfort: "★★★☆☆",
        entertainment: "★★★★☆",
        comments: "Flight was very comfortable.",
      },
      {
        airline: "Delta Airlines",
        cabinCrew: "★★★★★",
        meals: "★★★★☆",
        seatComfort: "★★★★☆",
        entertainment: "★★★☆☆",
        comments: "Two nice short flights.",
      },
    ];
  
    return (
      <main>
        <h2>Browse Reviews</h2>
        <div className="reviews-dashboard">
          {reviews.map((review, index) => (
            <div key={index} className="review-card">
              <h3>{review.airline}</h3>
              <p><strong>Cabin Crew:</strong> <span className="star-rating">{review.cabinCrew}</span></p>
              <p><strong>Meal and Snacks:</strong> <span className="star-rating">{review.meals}</span></p>
              <p><strong>Cabin and Seat Comfort:</strong> <span className="star-rating">{review.seatComfort}</span></p>
              <p><strong>In-flight Entertainment:</strong> <span className="star-rating">{review.entertainment}</span></p>
              <details>
                <summary>More Info</summary>
                <p>{review.comments}</p>
              </details>
            </div>
          ))}
        </div>
      </main>
    );
  }
  
  export default Browse;
  