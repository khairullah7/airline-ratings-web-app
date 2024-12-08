import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import ReviewCard from './ReviewCard';

function Browse({ reviews, setReviews }) {
  const [selectedAirline, setSelectedAirline] = useState('');
  const [sortKey, setSortKey] = useState('');

  const handleAirlineChange = (e) => setSelectedAirline(e.target.value);
  const handleSortChange = (e) => setSortKey(e.target.value);

  const filteredReviews = selectedAirline
    ? reviews.filter((review) =>
        review.airline.toLowerCase().includes(selectedAirline.toLowerCase())
      )
    : reviews;

  const sortedReviews = [...filteredReviews].sort((a, b) => {
    if (sortKey === 'cabinCrew') return b.cabinCrew - a.cabinCrew;
    if (sortKey === 'meals') return b.meals - a.meals;
    if (sortKey === 'seatComfort') return b.seatComfort - a.seatComfort;
    if (sortKey === 'entertainment') return b.entertainment - a.entertainment;
    return 0;
  });

  const airlines = reviews
    .map((review) => review.airline)
    .filter((value, index, self) => self.indexOf(value) === index)
    .sort();

  return (
    <main>
      <h1>Airline Reviews</h1>
      <h2>Browse Reviews</h2>
      <div className="filters">
        <select onChange={handleAirlineChange} value={selectedAirline}>
          <option value="">Select Airline</option>
          {airlines.map((airline, index) => (
            <option key={index} value={airline}>
              {airline}
            </option>
          ))}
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
    </main>
  );
}

export default Browse;
