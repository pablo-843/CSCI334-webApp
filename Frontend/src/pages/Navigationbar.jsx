import { Link } from 'react-router-dom';
import logo from '../assets/5kpic.png';
import './NavigationBar.css';

function Navbar() {
  return (
    <nav className="NavigationBar">
      <Link to="/" className="navbar-brand">
        <img src={logo} alt="site logo" className="navbar-logo" />
      </Link>
      <ul className="navbar-links">
        <li><Link to="/" className="navbar-link">Home</Link></li>
        <li><Link to="/raceinfo" className="navbar-link">Race Info</Link></li>
        <li><Link to="/login" className="navbar-link">Log in</Link></li>
        <li><Link to="/register" className="navbar-link signup-link">Sign up</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;