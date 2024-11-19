import AirlineCard from './AirlineCard';

function Explore() {
  const airlines = [
    { name: "Alaska Airlines", img: "img/alaska.jpg", tags: ["Low-Cost", "National", "Multi-class"] },
    { name: "Delta Airlines", img: "img/delta.png", tags: ["Legacy", "Global", "Multi-class"] },
  ];

  return (
    <main>
      <div className="card-container">
        {airlines.map((airline, index) => (
          <AirlineCard key={index} {...airline} />
        ))}
      </div>
    </main>
  );
}

export default Explore;
