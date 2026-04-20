import { Link } from 'react-router-dom';
import logo from '../assets/5kpic.png';
import './Navigationbar.css';

function Navbar() {
  return (
    <nav className="top-nav">
      <Link to="/" className="brand-link">
        <img src={logo} alt="site logo" className="brand-logo" />
      </Link>
      <ul className="nav-list">
        <li><Link to="/" className="nav-link">Home</Link></li>
        <li><Link to="/raceinfo" className="nav-link">Race Info</Link></li>
        <li><Link to="/login" className="nav-link">Log in</Link></li>
        <li><Link to="/register" className="nav-link signup-link">Sign up</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;
