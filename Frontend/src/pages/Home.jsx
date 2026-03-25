import { Link } from 'react-router-dom';
import logo from '../assets/5kpic.png';

function Home() {
  return (
    <div>
      <div style={{
        backgroundColor: '#1A2744',
        padding: '60px 20px',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <img
          src={logo}
          alt="Run Like the Wind Charity logo"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            opacity: 0.1
          }}
        />

        <div style={{ position: 'relative', maxWidth: '900px', margin: '0 auto' }}>
          <img
            src={logo}
            alt="Run Like the Wind Charity"
            style={{ width: '280px', maxWidth: '80%', marginBottom: '18px' }}
          />

          <div style={{
            backgroundColor: 'rgba(255, 107, 74, 0.2)',
            color: '#FF8F74',
            fontSize: '13px',
            padding: '6px 16px',
            borderRadius: '20px',
            display: 'inline-block',
            marginBottom: '20px'
          }}>
            June 19th · Charleston, SC
          </div>

          <h1 style={{
            color: 'white',
            fontSize: '48px',
            margin: '0 0 16px 0'
          }}>
            Run Like the Wind Charity
          </h1>

          <p style={{
            color: '#dddddd',
            fontSize: '18px',
            maxWidth: '650px',
            margin: '0 auto 30px auto'
          }}>
            Join the Run Like the Wind Charity 5K and help support local community programs in South Carolina.
          </p>

          <div style={{
            display: 'flex',
            gap: '16px',
            justifyContent: 'center',
            flexWrap: 'wrap'
          }}>
            <Link
              to="/register"
              style={{
                backgroundColor: '#FF6B4A',
                color: 'white',
                padding: '14px 28px',
                borderRadius: '8px',
                textDecoration: 'none',
                fontWeight: 'bold'
              }}
            >
              Register Now
            </Link>

            <a
              href="#about"
              style={{
                color: 'white',
                padding: '14px 28px',
                border: '2px solid white',
                borderRadius: '8px',
                textDecoration: 'none',
                fontWeight: 'bold'
              }}
            >
              Learn More
            </a>
          </div>
        </div>
      </div>

      <div style={{
        backgroundColor: '#FF6B4A',
        display: 'flex',
        justifyContent: 'center',
        flexWrap: 'wrap'
      }}>
        <div style={statBoxStyle}>
          <div style={statNumberStyle}>500+</div>
          <div style={statLabelStyle}>Runners Expected</div>
        </div>

        <div style={statBoxStyle}>
          <div style={statNumberStyle}>3.1</div>
          <div style={statLabelStyle}>Miles</div>
        </div>

        <div style={statBoxStyle}>
          <div style={statNumberStyle}>$50K</div>
          <div style={statLabelStyle}>Fundraising Goal</div>
        </div>

        <div style={statBoxStyle}>
          <div style={statNumberStyle}>Free</div>
          <div style={statLabelStyle}>To Enter</div>
        </div>
      </div>

      <div id="about" style={{
        backgroundColor: '#FFF9F5',
        padding: '60px 20px'
      }}>
        <h2 style={{
          textAlign: 'center',
          color: '#1A2744',
          fontSize: '32px',
          marginBottom: '8px'
        }}>
          About Run Like the Wind Charity
        </h2>

        <p style={{
          textAlign: 'center',
          color: '#666666',
          marginBottom: '40px'
        }}>
          Everything you need to know before race day.
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr',
          gap: '24px',
          maxWidth: '1000px',
          margin: '0 auto'
        }}>
          <div style={cardStyle}>
            <div style={{ fontSize: '32px', marginBottom: '12px' }}>❤️</div>
            <h3 style={cardTitleStyle}>The Charity</h3>
            <p style={cardTextStyle}>
              Run Like the Wind Charity helps support community outreach and youth-focused programs in South Carolina.<br />
              Every registration helps us make a bigger local impact.
            </p>
          </div>

          <div style={cardStyle}>
            <div style={{ fontSize: '32px', marginBottom: '12px' }}>🗓️</div>
            <h3 style={cardTitleStyle}>Race Details</h3>
            <p style={cardTextStyle}>
              Date: June 19th, 2025<br />
              Start time: 8:00 AM<br />
              Location: Waterfront Park, Charleston SC<br />
              Distance: 5K (3.1 miles)
            </p>
          </div>

          <div style={cardStyle}>
            <div style={{ fontSize: '32px', marginBottom: '12px' }}>📋</div>
            <h3 style={cardTitleStyle}>Schedule Preview</h3>
            <p style={cardTextStyle}>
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

const statBoxStyle = {
  padding: '20px 30px',
  textAlign: 'center',
  borderRight: '1px solid rgba(255,255,255,0.3)'
};

const statNumberStyle = {
  color: 'white',
  fontSize: '28px',
  fontWeight: 'bold'
};

const statLabelStyle = {
  color: 'rgba(255,255,255,0.85)',
  fontSize: '13px',
  marginTop: '4px'
};

const cardStyle = {
  backgroundColor: 'white',
  borderRadius: '16px',
  padding: '28px',
  boxShadow: '0 8px 24px rgba(0,0,0,0.08)',
  textAlign: 'center'
};

const cardTitleStyle = {
  color: '#1A2744',
  marginBottom: '10px'
};

const cardTextStyle = {
  color: '#555555',
  lineHeight: '1.7'
};

export default Home;
