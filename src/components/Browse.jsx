import React, { useState } from 'react';
import ReviewCard from './ReviewCard';

function Browse() {
  const [reviews] = useState([
    {
      airline: 'American Airlines',
      cabinCrew: 4,
      meals: 3,
      seatComfort: 3,
      entertainment: 4,
      comments: 'Flight was very comfortable.',
    },
    {
      airline: 'Delta Airlines',
      cabinCrew: 5,
      meals: 4,
      seatComfort: 4,
      entertainment: 3,
      comments: 'Two nice short flights.',
    },
    {
      airline: 'United Airlines',
      cabinCrew: 3,
      meals: 2,
      seatComfort: 2,
      entertainment: 3,
      comments: 'Mediocre experience overall.',
    },
    {
      airline: 'Southwest Airlines',
      cabinCrew: 4,
      meals: 3,
      seatComfort: 4,
      entertainment: 2,
      comments: 'Affordable but limited in flight entertainment.',
    },
    {
      airline: 'Alaska Airlines',
      cabinCrew: 5,
      meals: 4,
      seatComfort: 4,
      entertainment: 4,
      comments: 'Great customer service and smooth flights.',
    },
    {
      airline: 'JetBlue Airlines',
      cabinCrew: 4,
      meals: 4,
      seatComfort: 5,
      entertainment: 5,
      comments: 'Good comfort and in flight entertainment!',
    },
    {
      airline: 'Spirit Airlines',
      cabinCrew: 2,
      meals: 1,
      seatComfort: 2,
      entertainment: 1,
      comments: 'Bare minimum service but cheap fares.',
    },
    {
      airline: 'Frontier Airlines',
      cabinCrew: 3,
      meals: 2,
      seatComfort: 2,
      entertainment: 2,
      comments: 'Low cost option but lacks comfort/amenities.',
    },
    {
      airline: 'Hawaiian Airlines',
      cabinCrew: 5,
      meals: 5,
      seatComfort: 5,
      entertainment: 4,
      comments: 'Amazing experience! Perfect for vacation travel',
    },
    {
      airline: 'Allegiant Airlines',
      cabinCrew: 3,
      meals: 2,
      seatComfort: 3,
      entertainment: 1,
      comments: 'Decent for the price but limited services.',
    },
    {
      airline: 'Qatar Airways',
      cabinCrew: 5,
      meals: 5,
      seatComfort: 5,
      entertainment: 5,
      comments: 'Exceptional service highly recommended for long flights.',
    },
    {
      airline: 'Emirates Airlines',
      cabinCrew: 5,
      meals: 5,
      seatComfort: 5,
      entertainment: 5,
      comments: 'Luxury and comfort combined. Excellent',
    },
    {
      airline: 'Lufthansa',
      cabinCrew: 4,
      meals: 4,
      seatComfort: 4,
      entertainment: 4,
      comments: 'Efficient service with great food and comfort',
    },
    {
      airline: 'British Airways',
      cabinCrew: 4,
      meals: 3,
      seatComfort: 4,
      entertainment: 4,
      comments: 'Good experience with minor delays.',
    },
    {
      airline: 'Air Canada',
      cabinCrew: 4,
      meals: 4,
      seatComfort: 3,
      entertainment: 4,
      comments: 'Reliable flights with friendly staff.',
    },
  ]);


  const [filter, setFilter] = useState('');
  const [sortKey, setSortKey] = useState('');

  const handleFilterChange = (e) => {
    setFilter(e.target.value);
  };

  const handleSortChange = (e) => {
    setSortKey(e.target.value);
  };

  const filteredReviews = reviews.filter((review) =>
    review.airline.toLowerCase().includes(filter.toLowerCase())
  );

  const sortedReviews = [...filteredReviews].sort((a, b) => {
    if (sortKey === 'cabinCrew') return b.cabinCrew - a.cabinCrew;
    if (sortKey === 'meals') return b.meals - a.meals;
    if (sortKey === 'seatComfort') return b.seatComfort - a.seatComfort;
    if (sortKey === 'entertainment') return b.entertainment - a.entertainment;
    return 0;
  });

  return (
    <main>
      <h2>Browse Reviews</h2>
      <div className="filters">
        <input
          type="text"
          placeholder="Filter by airline..."
          value={filter}
          onChange={handleFilterChange}
        />
        <select onChange={handleSortChange} value={sortKey}>
          <option value="">Sort by</option>
          <option value="cabinCrew">Cabin Crew Rating</option>
          <option value="meals">Meal Rating</option>
          <option value="seatComfort">Seat Comfort Rating</option>
          <option value="entertainment">Entertainment Rating</option>
        </select>
      </div>
      <div className="reviews-dashboard">
        {sortedReviews.map((review, index) => (
          <ReviewCard key={index} review={review} />
        ))}
      </div>
    </main>
  );
}

export default Browse;
