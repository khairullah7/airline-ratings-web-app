import { Link } from 'react-router-dom'; 
import AirlineCard from './AirlineCard';
import AirlineDetails from './AirlineDetails'

function Explore() {
  const airlines = [
  { name: "Alaska Airlines", img: "img/alaska.jpg", tags: ["Low-Cost", "National", "Multi-class"] },
  { name: "Allegiant Airlines", img: "img/allegiant.png", tags: ["Ultra-low-Cost", "Regional", "Economy Only"] },
  { name: "American Airlines", img: "img/american.jpg", tags: ["Legacy", "Global", "Multi-class"] },
  { name: "Delta Airlines", img: "img/delta.png", tags: ["Legacy", "Global", "Multi-class"] },
  { name: "Frontier Airlines", img: "img/frontier.png", tags: ["Ultra-low-Cost", "Regional", "Economy Only"] },
  { name: "Hawaiian Airlines", img: "img/hawaiian.png", tags: ["Low-Cost", "Regional", "Multi-class"] },
  { name: "JetBlue Airlines", img: "img/jetblue.png", tags: ["Low-Cost", "National", "Economy and Premium Only"] },
  { name: "Southwest Airlines", img: "img/southwest.png", tags: ["Low-Cost", "National", "Economy Only"] },
  { name: "Spirit Airlines", img: "img/spirit.png", tags: ["Ultra-low-Cost", "National", "Economy Only"] },
  { name: "United Airlines", img: "img/united.png", tags: ["Legacy", "National", "Multi-class"] },
];

  return (
    <main>
      <div className="card-container">
        {airlines.map((airline, index) => (
          <Link key={index} to={`/airline/${airline.name}`}>
            <AirlineCard {...airline} />
          </Link>
        ))}
      </div>
    </main>
  );
}

export default Explore;
