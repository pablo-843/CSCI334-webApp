import { Link } from 'react-router-dom';
import logo from '../assets/5kpic.png';
import './Home.css';

function Home() {
  return (
    <div className="home-container">
      <div className="home-banner">
        <img
          src={logo}
          alt="Run Like the Wind Charity logo"
          className="home-banner-bg"
        />

        <div className="home-banner-content">
          <img
            src={logo}
            alt="Run Like the Wind Charity"
            className="home-logo"
          />

          <div className="home-event-badge">
            June 19th · Charleston, SC
          </div>

          <h1 className="home-main-title">
            Run Like the Wind Charity
          </h1>

          <p className="home-main-subtitle">
            Join the Run Like the Wind Charity 5K and help support local community programs in South Carolina.
          </p>

          <div className="home-banner-actions">
            <Link
              to="/register"
              className="home-register-button"
            >
              Register Now
            </Link>

            <a
              href="#about"
              className="home-learn-button"
            >
              Learn More
            </a>
          </div>
        </div>
      </div>

      <div className="home-stats-row">
        <div className="home-stat-item">
          <div className="home-stat-number">500+</div>
          <div className="home-stat-text">Runners Expected</div>
        </div>

        <div className="home-stat-item">
          <div className="home-stat-number">3.1</div>
          <div className="home-stat-text">Miles</div>
        </div>

        <div className="home-stat-item">
          <div className="home-stat-number">$50K</div>
          <div className="home-stat-text">Fundraising Goal</div>
        </div>

        <div className="home-stat-item">
          <div className="home-stat-number">Free</div>
          <div className="home-stat-text">To Enter</div>
        </div>
      </div>

      <div id="about" className="home-about-section">
        <h2 className="home-about-section-title">
          About Run Like the Wind Charity
        </h2>

        <p className="home-about-section-subtitle">
          Everything you need to know before race day.
        </p>

        <div className="home-info-grid">
          <div className="home-info-card">
            <div className="home-info-icon">❤️</div>
            <h3 className="home-info-title">The Charity</h3>
            <p className="home-info-text">
              Run Like the Wind Charity helps support community outreach and youth-focused programs in South Carolina.<br />
              Every registration helps us make a bigger local impact.
            </p>
          </div>

          <div className="home-info-card">
            <div className="home-info-icon">🗓️</div>
            <h3 className="home-info-title">Race Details</h3>
            <p className="home-info-text">
              Date: June 19th, 2025<br />
              Start time: 8:00 AM<br />
              Location: Waterfront Park, Charleston SC<br />
              Distance: 5K (3.1 miles)
            </p>
          </div>

          <div className="home-info-card">
            <div className="home-info-icon">📋</div>
            <h3 className="home-info-title">Schedule Preview</h3>
            <p className="home-info-text">
              7:00 AM - Packet pickup<br />
              7:30 AM - Warm up session<br />
              8:00 AM - Race starts<br />
              10:00 AM - Awards ceremony
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;

