import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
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
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/browse" element={<Browse />} />
        <Route path="/compare" element={<Compare />} />
        <Route path="/upload" element={<Upload />} />
        <Route path="/confirmation" element={<Confirmation />} />
        <Route path="/airline/:name" element={<AirlineDetails />} /> 
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
