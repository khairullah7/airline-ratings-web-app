import Navigation from './Navigation';
import MobileMenu from './MobileMenu';
import { useScreenSize } from './useScreenSize';

function Header() {
  console.log("Header component rendered");
  const isMobile = useScreenSize();

  return (
    <header>
      <h1>Airline Ratings</h1>
      {isMobile ? <MobileMenu /> : <Navigation />}
    </header>
  );
}

export default Header;
