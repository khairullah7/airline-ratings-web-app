import React from 'react';
import { Form, Row, Col } from 'react-bootstrap';

function ExploreFilter({ filters, onFilterChange }) {
  const handleCheckboxChange = (filterCategory, option) => {
    const updatedFilters = { ...filters };
    if (updatedFilters[filterCategory].includes(option)) {
      updatedFilters[filterCategory] = updatedFilters[filterCategory].filter(
        (item) => item !== option
      );
    } else {
      updatedFilters[filterCategory].push(option);
    }
    onFilterChange(updatedFilters);
  };

  const renderFilterOptions = (name, options) => {
    return options.map((option) => (
      <Form.Check
        key={option}
        type="checkbox"
        label={option}
        checked={filters[name].includes(option)}
        onChange={() => handleCheckboxChange(name, option)}
      />
    ));
  };

  return (
    <div className="filter-section">
      <h4>Filter Airlines</h4>
      <Form>
        <Row>
          {filters.categories.map((category, index) => (
            <Col key={index}>
              <h5>{category.name}</h5>
              {renderFilterOptions(category.name, category.options)}
            </Col>
          ))}
        </Row>
      </Form>
    </div>
  );
}

export default ExploreFilter;
