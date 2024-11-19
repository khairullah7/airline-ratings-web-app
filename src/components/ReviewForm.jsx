import React, { useState } from 'react';

function ReviewForm({ onSubmit }) {
  const [formData, setFormData] = useState({
    airline: '',
    cabinCrew: '',
    mealSnacks: '',
    cabinComfort: '',
    inflightEntertainment: '',
    comments: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form Submitted:', formData);
    if (onSubmit) onSubmit(formData);
    setFormData({
      airline: '',
      cabinCrew: '',
      mealSnacks: '',
      cabinComfort: '',
      inflightEntertainment: '',
      comments: '',
    });
  };

  return (
    <form className="review-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="airline">Choose an Airline:</label>
        <select
          id="airline"
          name="airline"
          value={formData.airline}
          onChange={handleChange}
          required
        >
          <option value="">Select an Airline</option>
          <option value="american">American Airlines</option>
          <option value="delta">Delta Airlines</option>
          <option value="united">United Airlines</option>
          <option value="southwest">Southwest Airlines</option>
          <option value="alaska">Alaska Airlines</option>
          <option value="hawaiian">Hawaiian Airlines</option>
          <option value="spirit">Spirit Airlines</option>
          <option value="frontier">Frontier Airlines</option>
          <option value="jetblue">JetBlue Airlines</option>
          <option value="allegiant">Allegiant Airlines</option>
        </select>
      </div>

      {['cabinCrew', 'mealSnacks', 'cabinComfort', 'inflightEntertainment'].map((category) => (
        <div className="form-group" key={category}>
          <label htmlFor={category}>
            {category.replace(/([A-Z])/g, ' $1').replace(/^./, (str) => str.toUpperCase())}:
          </label>
          <div className="star-rating">
            {[5, 4, 3, 2, 1].map((rating) => (
              <React.Fragment key={rating}>
                <input
                  type="radio"
                  id={`${category}-${rating}`}
                  name={category}
                  value={rating}
                  onChange={handleChange}
                  checked={formData[category] === String(rating)}
                  required
                />
                <label htmlFor={`${category}-${rating}`}>★</label>
              </React.Fragment>
            ))}
          </div>
        </div>
      ))}

      <div className="form-group">
        <label htmlFor="comments">Additional Comments:</label>
        <textarea
          id="comments"
          name="comments"
          value={formData.comments}
          onChange={handleChange}
          rows="4"
        ></textarea>
      </div>

      <div className="form-group submit-group">
        <button type="submit">Submit Review</button>
      </div>
    </form>
  );
}

export default ReviewForm;
