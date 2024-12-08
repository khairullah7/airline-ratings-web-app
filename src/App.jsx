import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState } from 'react'; 
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './components/Home';
import Explore from './components/Explore';
import Browse from './components/Browse';
import Compare from './components/Compare';
import Upload from './components/Upload';
import Confirmation from './components/Confirmation';
import AirlineDetails from './components/AirlineDetails';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  const [reviews, setReviews] = useState([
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
      comments: 'Affordable but limited in-flight entertainment.',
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
      comments: 'Good comfort and in-flight entertainment!',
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
      comments: 'Low-cost option but lacks comfort/amenities.',
    },
    {
      airline: 'Hawaiian Airlines',
      cabinCrew: 5,
      meals: 5,
      seatComfort: 5,
      entertainment: 4,
      comments: 'Amazing experience! Perfect for vacation travel.',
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
      comments: 'Exceptional service, highly recommended for long flights.',
    },
    {
      airline: 'Emirates Airlines',
      cabinCrew: 5,
      meals: 5,
      seatComfort: 5,
      entertainment: 5,
      comments: 'Luxury and comfort combined. Excellent.',
    },
    {
      airline: 'Lufthansa',
      cabinCrew: 4,
      meals: 4,
      seatComfort: 4,
      entertainment: 4,
      comments: 'Efficient service with great food and comfort.',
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

  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<Explore />} />
        {/* Pass reviews and setReviews to Browse component */}
        <Route path="/browse" element={<Browse reviews={reviews} setReviews={setReviews} />} />
        <Route path="/compare" element={<Compare />} />
        {/* Pass setReviews to Upload component */}
        <Route path="/upload" element={<Upload setReviews={setReviews} />} />
        <Route path="/confirmation" element={<Confirmation />} />
        <Route path="/airline/:name" element={<AirlineDetails />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
