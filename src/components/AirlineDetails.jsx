import { useParams } from 'react-router-dom';

function AirlineDetails() {
    const { name } = useParams(); // Get airline name from URL
    const airlines = [
        { name: "Alaska Airlines", img: "/img/alaska.jpg", tags: ["Low-Cost", "National", "Multi-class"], rating: { crew: 4, meals: 3, comfort: 3, entertainment: 4 }, info: "Flight was very comfortable." },
        { name: "Allegiant Airlines", img: "/img/allegiant.png", tags: ["Ultra-low-Cost", "Regional", "Economy Only"], rating: { crew: 3, meals: 2, comfort: 2, entertainment: 2 }, info: "Flight was average." },
        { name: "American Airlines", img: "/img/american.jpg", tags: ["Legacy", "Global", "Multi-class"], rating: { crew: 3, meals: 2, comfort: 2, entertainment: 2 }, info: "Flight was average."  },
        { name: "Delta Airlines", img: "/img/delta.png", tags: ["Legacy", "Global", "Multi-class"], rating: { crew: 3, meals: 2, comfort: 2, entertainment: 2 }, info: "Flight was average." },
        { name: "Frontier Airlines", img: "/img/frontier.png", tags: ["Ultra-low-Cost", "Regional", "Economy Only"], rating: { crew: 3, meals: 2, comfort: 2, entertainment: 2 }, info: "Flight was average."  },
        { name: "Hawaiian Airlines", img: "/img/hawaiian.png", tags: ["Low-Cost", "Regional", "Multi-class"], rating: { crew: 3, meals: 2, comfort: 2, entertainment: 2 }, info: "Delay...."  },
        { name: "JetBlue Airlines", img: "/img/jetblue.png", tags: ["Low-Cost", "National", "Economy and Premium Only"], rating: { crew: 3, meals: 2, comfort: 2, entertainment: 2 }, info: "Flight was average."  },
        { name: "Southwest Airlines", img: "/img/southwest.png", tags: ["Low-Cost", "National", "Economy Only"], rating: { crew: 3, meals: 2, comfort: 2, entertainment: 2 }, info: "Flight was amazing."  },
        { name: "Spirit Airlines", img: "/img/spirit.png", tags: ["Ultra-low-Cost", "National", "Economy Only"], rating: { crew: 3, meals: 2, comfort: 2, entertainment: 2 }, info: "Seating was the worst."  },
        { name: "United Airlines", img: "/img/united.png", tags: ["Legacy", "National", "Multi-class"], rating: { crew: 3, meals: 2, comfort: 2, entertainment: 2 }, info: "Flight was great."  },
    ];

    const airline = airlines.find(a => a.name === name);

    return (
        <main>
            {airline ? (
                <section className="airline">
                    <div className="airline-card">
                        <div className="logo-box">
                            <img src={airline.img} alt={`${airline.name} logo`} className="airline-logo" />
                        </div>
                    </div>

                    <div className="airline-review">
                        <h2>{airline.name}</h2>
                        <p><strong>Cabin Crew:</strong> <span className="star-rating">{'★'.repeat(airline.rating.crew)}{'☆'.repeat(5 - airline.rating.crew)}</span></p>
                        <p><strong>Meal and Snacks:</strong> <span className="star-rating">{'★'.repeat(airline.rating.meals)}{'☆'.repeat(5 - airline.rating.meals)}</span></p>
                        <p><strong>Cabin and Seat Comfort:</strong> <span className="star-rating">{'★'.repeat(airline.rating.comfort)}{'☆'.repeat(5 - airline.rating.comfort)}</span></p>
                        <p><strong>In-flight Entertainment:</strong> <span className="star-rating">{'★'.repeat(airline.rating.entertainment)}{'☆'.repeat(5 - airline.rating.entertainment)}</span></p>
                        <details>
                            <summary>More Info</summary>
                            <p>{airline.info}</p>
                        </details>
                    </div>
                </section>
            ) : (
                <p>Airline not found</p>
            )}
        </main>
    );
}

export default AirlineDetails;