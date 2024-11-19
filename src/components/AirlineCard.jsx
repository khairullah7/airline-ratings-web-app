function AirlineCard({ name, img, tags }) {
    return (
      <div className="card">
        <a href="/airlinecards">
          <img src={img} className="card-img-top" alt={`${name} logo`} />
          <div className="card-body">
            <h5 className="card-title">{name}</h5>
            <div className="attributes">
              {tags.map((tag, index) => (
                <div key={index} className="tag">{tag}</div>
              ))}
            </div>
          </div>
        </a>
      </div>
    );
  }
  
  export default AirlineCard;
