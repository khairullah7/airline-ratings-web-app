import React, { useState, useEffect } from 'react';
import ReviewCard from './ReviewCard';

function Browse({ reviews, loading }) {
  const [selectedAirline, setSelectedAirline] = useState('');
  const [sortKey, setSortKey] = useState('');
  const [airlines, setAirlines] = useState([]);

  useEffect(() => {
    if (reviews.length > 0) {
      const airlineList = reviews
        .map((review) => review.airline)
        .filter((value, index, self) => self.indexOf(value) === index)
        .sort();
      setAirlines(airlineList);
    }
  }, [reviews]);

  const handleAirlineChange = (e) => setSelectedAirline(e.target.value);
  const handleSortChange = (e) => setSortKey(e.target.value);

  let filteredReviews = [];
  if (selectedAirline) {
    for (let i = 0; i < reviews.length; i++) {
      if (reviews[i].airline.toLowerCase().includes(selectedAirline.toLowerCase())) {
        filteredReviews.push(reviews[i]);
      }
    }
  } else {
    filteredReviews = reviews;
  }

  let sortedReviews = [...filteredReviews]; 
  if (sortKey) {
    sortedReviews.sort((a, b) => {
      if (sortKey === 'cabinCrew') return b.cabinCrew - a.cabinCrew;
      if (sortKey === 'meals') return b.meals - a.meals;
      if (sortKey === 'seatComfort') return b.seatComfort - a.seatComfort;
      if (sortKey === 'entertainment') return b.entertainment - a.entertainment;
      return 0;
    });
  }

  return (
    <main>
      <h1>Airline Reviews</h1>
      <h2>Browse Reviews</h2>

      {loading && <div>Loading reviews...</div>}

      {!loading && (
        <>
          <div className="filters">
            <select onChange={handleAirlineChange} value={selectedAirline}>
              <option value="">Select Airline</option>
              {airlines.length > 0 ? (
                airlines.map((airline, index) => (
                  <option key={index} value={airline}>
                    {airline}
                  </option>
                ))
              ) : (
                <option>No airlines available</option>
              )}
            </select>

            <select onChange={handleSortChange} value={sortKey}>
              <option value="">Sort by</option>
              <option value="cabinCrew">Cabin Crew Rating</option>
              <option value="meals">Meal Rating</option>
              <option value="seatComfort">Seat Comfort Rating</option>
              <option value="entertainment">Entertainment Rating</option>
            </select>
          </div>

          <div className="reviews-dashboard">
            {sortedReviews.length > 0 ? (
              sortedReviews.map((review, index) => (
                <ReviewCard key={index} review={review} />
              ))
            ) : (
              <p>No reviews match your filter criteria</p>
            )}
          </div>
        </>
      )}
    </main>
  );
}

export default Browse;
