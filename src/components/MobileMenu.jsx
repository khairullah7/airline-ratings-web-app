import { Link } from 'react-router-dom';
import { useState } from 'react';

export default MobileMenu;

function MobileMenu() {
    const[menuState, setMenu] = useState(false);

    let menuClass = 'mobileMenu';
    if(menuState) {
        menuClass += "On";
    }

    const toggleMenu = () => {setMenu(prev => !prev)};

    return (
        <nav>
            <button className="hamburger" onClick={toggleMenu}>
            </button>

            <ul className={menuClass}>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/explore">Explore Airlines</Link></li>
                <li><Link to="/upload">Upload Review</Link></li>
                <li><Link to="/browse">Browse Reviews</Link></li>
                <li><Link to="/compare">Compare</Link></li>
            </ul>
        </nav>  
    )
}