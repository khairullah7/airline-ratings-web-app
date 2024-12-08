import React from 'react';

function ReviewForm({ formData, onChange, onSubmit }) {
  return (
    <form className="review-form" onSubmit={onSubmit}>
      <div className="form-group">
        <label htmlFor="airline">Choose an Airline:</label>
        <select
          id="airline"
          name="airline"
          value={formData.airline}
          onChange={onChange}
          required
        >
          <option value="">Select an Airline</option>
          <option value="American Airlines">American Airlines</option>
          <option value="Delta Airlines">Delta Airlines</option>
          <option value="United Airlines">United Airlines</option>
          <option value="Southwest Airlines">Southwest Airlines</option>
          <option value="Alaska Airlines">Alaska Airlines</option>
          <option value="Hawaiian Airlines">Hawaiian Airlines</option>
          <option value="Spirit Airlines">Spirit Airlines</option>
          <option value="Frontier Airlines">Frontier Airlines</option>
          <option value="JetBlue Airlines">JetBlue Airlines</option>
          <option value="Allegiant Airlines">Allegiant Airlines</option>
        </select>
      </div>

      {['cabinCrew', 'meals', 'seatComfort', 'entertainment'].map((category) => (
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
                  onChange={onChange}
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
          onChange={onChange}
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
