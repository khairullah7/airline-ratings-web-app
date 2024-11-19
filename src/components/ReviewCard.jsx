import React from 'react';

function ReviewCard({ review }) {
  const { airline, cabinCrew, meals, seatComfort, entertainment, comments } = review;

  return (
    <div className="review-card">
      <h3>{airline}</h3>
      <p>
        <strong>Cabin Crew:</strong> <span className="star-rating">{'★'.repeat(cabinCrew)}</span>
      </p>
      <p>
        <strong>Meal and Snacks:</strong> <span className="star-rating">{'★'.repeat(meals)}</span>
      </p>
      <p>
        <strong>Cabin and Seat Comfort:</strong> <span className="star-rating">{'★'.repeat(seatComfort)}</span>
      </p>
      <p>
        <strong>In-flight Entertainment:</strong> <span className="star-rating">{'★'.repeat(entertainment)}</span>
      </p>
      <details>
        <summary>More Info</summary>
        <p>{comments}</p>
      </details>
    </div>
  );
}

export default ReviewCard;
