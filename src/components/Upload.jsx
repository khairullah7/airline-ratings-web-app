import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ReviewForm from './ReviewForm';
import { getDatabase, ref, push } from 'firebase/database'; 

function Upload({ setReviews }) {
  const [formData, setFormData] = useState({
    airline: '',
    cabinCrew: '',
    meals: '',
    seatComfort: '',
    entertainment: '',
    comments: '',
  });

  const navigate = useNavigate();

  const saveReviewToFirebase = (newReview) => {
    const db = getDatabase();
    const reviewsRef = ref(db, 'reviews');
    push(reviewsRef, newReview)
      .catch((error) => {
        console.error('Error saving review:', error);
        alert('There was an error saving your review. Please try again later.');
      });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.airline.trim() ||
      !formData.cabinCrew ||
      !formData.meals ||
      !formData.seatComfort ||
      !formData.entertainment
    ) {
      alert('Please fill in all the fields.');
      return;
    }

    const newReview = {
      ...formData,
      cabinCrew: Number(formData.cabinCrew),
      meals: Number(formData.meals),
      seatComfort: Number(formData.seatComfort),
      entertainment: Number(formData.entertainment),
    };

    saveReviewToFirebase(newReview);

    setReviews((prevReviews) => [...prevReviews, newReview]);

    setFormData({
      airline: '',
      cabinCrew: '',
      meals: '',
      seatComfort: '',
      entertainment: '',
      comments: '',
    });

    navigate('/browse');
  };

  return (
    <main>
      <section>
        <h2>Submit a Review</h2>
        <ReviewForm
          formData={formData}
          onChange={(e) => {
            const { name, value } = e.target;
            setFormData((prev) => ({ ...prev, [name]: value }));
          }}
          onSubmit={handleSubmit}
        />
      </section>
    </main>
  );
}

export default Upload;
