import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import AirlineCard from './AirlineCard';
import airlinesData from '../Data/airlines.json';
import filterData from '../Data/filter.json'; 
import ExploreFilter from './ExploreFilter'; 
import { Button } from 'react-bootstrap'; 
import { FaFilter } from 'react-icons/fa';

function Explore() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState({
    "Carrier Type": [],
    "Network": [],
    "Classes Available": [],
    categories: filterData.filters,
  });
  const [showFilters, setShowFilters] = useState(false); 

  const handleSearchChange = (event) => {
    setSearchQuery(event.target.value);
  };

  const handleFilterChange = (updatedFilters) => {
    setFilters(updatedFilters);
  };

  const toggleFilters = () => {
    setShowFilters(!showFilters); 
  };

  const filteredAirlines = airlinesData.filter((airline) => {
    const matchesSearch = airline.name.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesFilters = Object.keys(filters)
      .filter((key) => key !== "categories")
      .every((category) =>
        filters[category].length === 0 ||
        filters[category].some((filter) => airline.tags.includes(filter))
      );

    return matchesSearch && matchesFilters;
  });

  return (
    <main>
      <div className="search-bar">
        <label htmlFor="filter">Search:</label>
        <input
          type="text"
          id="filter"
          value={searchQuery}
          onChange={handleSearchChange}
          placeholder="Search by Name"
        />
      </div>

      <div className="search-actions">
        <Button
          variant="outline-primary"
          onClick={toggleFilters} 
          className="filter-button"
        >
          <FaFilter className="filter-icon" />
        </Button>
      </div>

      {showFilters && (
        <ExploreFilter filters={filters} onFilterChange={handleFilterChange} /> 
      )}

      <div className="card-container">
        {filteredAirlines.length > 0 ? (
          filteredAirlines.map((airline, index) => (
            <Link key={index} to={`/airline/${airline.name}`}>
              <AirlineCard {...airline} />
            </Link>
          ))
        ) : (
          <p>No results</p>
        )}
      </div>
    </main>
  );
}

export default Explore;
