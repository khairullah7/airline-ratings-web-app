import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { getDatabase, ref, onValue } from 'firebase/database'; 
import { initializeApp } from 'firebase/app';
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

const firebaseConfig = {
  apiKey: "AIzaSyDLHEXG_ijWbVNmjJQM624-CUKMld1eOKQ",
  authDomain: "airlinesproject-a6244.firebaseapp.com",
  databaseURL: "https://airlinesproject-a6244-default-rtdb.firebaseio.com",
  projectId: "airlinesproject-a6244",
  storageBucket: "airlinesproject-a6244.firebasestorage.app",
  messagingSenderId: "865220321934",
  appId: "1:865220321934:web:e80d965860b47f4d025fdf",
  measurementId: "G-2GEH730VKQ"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

function App() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const reviewsRef = ref(db, 'reviews');
    const fetchReviews = async () => {
      try {
        setLoading(true);
        onValue(reviewsRef, (snapshot) => {
          const data = snapshot.val();
          const reviewsArray = data ? Object.values(data) : [];
          setReviews(reviewsArray);
          setLoading(false);
        });
      } catch (error) {
        console.error("Error fetching reviews:", error);
        setLoading(false);
      }
    };

    fetchReviews();
  }, []);

  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/browse" element={<Browse reviews={reviews} loading={loading} />} />
        <Route path="/compare" element={<Compare />} />
        <Route path="/upload" element={<Upload setReviews={setReviews} />} />
        <Route path="/confirmation" element={<Confirmation />} />
        <Route path="/airline/:name" element={<AirlineDetails />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
