import { Link } from 'react-router-dom';

function Navigation() {
  return (
    <nav>
      <ul className="navBar">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/explore">Explore Airlines</Link></li>
        <li><Link to="/upload">Upload Review</Link></li>
        <li><Link to="/browse">Browse Reviews</Link></li>
        <li><Link to="/compare">Compare</Link></li>
      </ul>
    </nav>
  );
}

export default Navigation;
