import React, { useState } from 'react';

const airlines = [
  { id: 'american', name: 'American Airlines', img: '/img/american.jpg', ratings: ['★★★★☆', '★★★☆☆', '★★★☆☆', '★★★★☆'] },
  { id: 'delta', name: 'Delta Airlines', img: '/img/delta.png', ratings: ['★★★★★', '★★★★☆', '★★★★☆', '★★★☆☆'] },
  { id: 'alaska', name: 'Alaska Airlines', img: '/img/alaska.jpg', ratings: ['★★★★☆', '★★★★☆', '★★★★☆', '★★★★☆'] },
  { id: 'united', name: 'United Airlines', img: '/img/united.png', ratings: ['★★★☆☆', '★★★☆☆', '★★★☆☆', '★★★☆☆'] },
];

function Compare() {
  const [selectedAirline1, setSelectedAirline1] = useState(airlines[0].id);
  const [selectedAirline2, setSelectedAirline2] = useState(airlines[1].id);

  const handleChange1 = (e) => setSelectedAirline1(e.target.value);
  const handleChange2 = (e) => setSelectedAirline2(e.target.value);

  const airline1 = airlines.find((airline) => airline.id === selectedAirline1);
  const airline2 = airlines.find((airline) => airline.id === selectedAirline2);

  return (
    <main className="compare">
      <div className="airline">
        <select value={selectedAirline1} onChange={handleChange1}>
          {airlines.map((airline) => (
            <option key={airline.id} value={airline.id}>
              {airline.name}
            </option>
          ))}
        </select>
        <div className="airline-card">
          <div className="logo-box">
            <img src={airline1.img} alt={`${airline1.name} logo`} className="airline-logo" />
          </div>
          <div className="airline-review">
            <h2>{airline1.name}</h2>
            <p>
              <strong>Cabin Crew:</strong> <span className="star-rating">{airline1.ratings[0]}</span>
            </p>
            <p>
              <strong>Meal and Snacks:</strong> <span className="star-rating">{airline1.ratings[1]}</span>
            </p>
            <p>
              <strong>Cabin and Seat Comfort:</strong> <span className="star-rating">{airline1.ratings[2]}</span>
            </p>
            <p>
              <strong>In-flight Entertainment:</strong> <span className="star-rating">{airline1.ratings[3]}</span>
            </p>
          </div>
        </div>
      </div>

      <div className="airline">
        <select value={selectedAirline2} onChange={handleChange2}>
          {airlines.map((airline) => (
            <option key={airline.id} value={airline.id}>
              {airline.name}
            </option>
          ))}
        </select>
        <div className="airline-card">
          <div className="logo-box">
            <img src={airline2.img} alt={`${airline2.name} logo`} className="airline-logo" />
          </div>
          <div className="airline-review">
            <h2>{airline2.name}</h2>
            <p>
              <strong>Cabin Crew:</strong> <span className="star-rating">{airline2.ratings[0]}</span>
            </p>
            <p>
              <strong>Meal and Snacks:</strong> <span className="star-rating">{airline2.ratings[1]}</span>
            </p>
            <p>
              <strong>Cabin and Seat Comfort:</strong> <span className="star-rating">{airline2.ratings[2]}</span>
            </p>
            <p>
              <strong>In-flight Entertainment:</strong> <span className="star-rating">{airline2.ratings[3]}</span>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Compare;
