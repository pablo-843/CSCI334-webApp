import { Link } from 'react-router-dom';
import runmap from '../assets/runmap.png';
import './RaceInfo.css';

function RaceInfo() {
  const infoItems = [
    { icon: '📍', label: 'Location', value: 'Park Circle, North Charleston' },
    { icon: '🗓️', label: 'Date', value: 'June 19, 2025' },
    { icon: '⏰', label: 'Start Time', value: '8:00 AM' },
    { icon: '🏃', label: 'Distance', value: '5K (3.1 miles)' },
    { icon: '💰', label: 'Entry Fee', value: 'Free' },
    { icon: '👕', label: 'T-Shirt', value: 'First 200 runners' }
  ];

  const scheduleItems = [
    { time: '6:30 AM', event: 'Venue opens - setup and warmup area available' },
    { time: '7:00 AM', event: 'Packet pickup and bib distribution opens' },
    { time: '7:30 AM', event: 'Group warm-up led by local coaches' },
    { time: '7:50 AM', event: 'Opening remarks and charity mission speech' },
    { time: '8:00 AM', event: 'Race starts - Wave A (competitive runners)' },
    { time: '8:10 AM', event: 'Race starts - Wave B (casual and family runners)' },
    { time: '8:30 AM', event: 'First finishers expected - finish line open' },
    { time: '9:30 AM', event: 'Course closes' },
    { time: '10:00 AM', event: 'Awards ceremony and raffle prizes' },
    { time: '10:30 AM', event: 'Post-race food, music and community fair' }
  ];

  const faqItems = [
    { question: 'Is there a registration fee?', answer: 'No, the race is completely free to enter.' },
    { question: 'Do I need to be a runner?', answer: 'Not at all. Walkers and strollers are welcome in Wave B.' },
    { question: 'What do I get for registering?', answer: 'A race bib, finisher certificate, and a t-shirt for the first 200 runners.' },
    { question: 'Is there an age minimum?', answer: 'No minimum age. Kids under 12 must be accompanied by an adult.' },
    { question: 'What if it rains?', answer: 'The race runs rain or shine. Only severe lightning will cause a delay.' },
    { question: 'Where do results get posted?', answer: 'Results are posted on this website within 24 hours of the race.' }
  ];

  return (
    <div className="race-page">
      <div className="race-banner">
        <div className="race-banner-badge">
          June 19, 2025 | Park Circle, North Charleston, SC
        </div>

        <h1 className="race-banner-title">Run Like the Wind Charity 5K</h1>

        <p className="race-banner-text">
          A community-powered 5K run raising funds to bring after-school
          sports programs to underprivileged youth across the Lowcountry.
        </p>

        <Link to="/register" className="race-banner-button">
          Register Now - It's Free!
        </Link>
      </div>

      <div className="race-info-bar">
        {infoItems.map(function (item) {
          return (
            <div key={item.label} className="race-info-item">
              <div className="race-info-icon">{item.icon}</div>
              <div className="race-info-label">{item.label}</div>
              <div className="race-info-value">{item.value}</div>
            </div>
          );
        })}
      </div>

      <div className="race-content">
        <div className="race-card">
          <h2 className="race-card-title">Our Story and Mission</h2>

          <p className="race-text">
            Run Like the Wind Charity was founded in 2019 by a group of Charleston-area
            families who lost loved ones to cancer. What started as a way to honor those
            they lost quickly grew into a powerful community movement, with runners showing
            up every year to fight back against a disease that has touched nearly every
            family in the Lowcountry.
          </p>

          <p className="race-text">
            Our annual 5K started as a small neighborhood jog with 40 participants. Today
            it draws over 500 runners from across South Carolina and has raised more than
            <strong> $180,000</strong> for cancer research and patient support programs
            at the Medical University of South Carolina in Charleston.
          </p>

          <p className="race-text">
            Every dollar raised goes directly toward funding clinical trials, supporting
            local cancer patients with transportation and care costs, and expanding
            early detection programs in underserved communities across the state.
            <strong> This year's goal is $50,000</strong> for research at MUSC's
            oncology department.
          </p>
        </div>

        <div className="race-card">
          <h2 className="race-card-title">Course Map</h2>

          <p className="race-text">
            The course runs through the Park Circle neighborhood. It is flat, fast,
            and family-friendly. Water stations are located at Mile 1 and Mile 2.
          </p>

          <img
            src={runmap}
            alt="Park Circle 5K course map"
            className="race-map-image"
          />

          <div className="race-course-details">
            <div className="race-course-item">
              <strong>Start and Finish:</strong> Park Circle Rec Center, 1095 Montague Ave
            </div>
            <div className="race-course-item">
              <strong>Water Station 1:</strong> North Park Blvd at Mile 1
            </div>
            <div className="race-course-item">
              <strong>Water Station 2:</strong> Spruill Ave at Mile 2
            </div>
          </div>
        </div>

        <div className="race-card">
          <h2 className="race-card-title">Race Day Schedule</h2>

          <div className="race-schedule-table">
            {scheduleItems.map(function (item) {
              return (
                <div key={item.time} className="race-schedule-row">
                  <span className="race-schedule-time">{item.time}</span>
                  <span className="race-schedule-event">{item.event}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="race-two-col">
          <div className="race-card">
            <h2 className="race-card-title">Race Rules</h2>

            <ul className="race-list">
              <li>All participants must register online before race day.</li>
              <li>Bibs must be worn visibly on the front of your shirt.</li>
              <li>Strollers and leashed dogs are welcome in Wave B only.</li>
              <li>Headphones are allowed but keep one ear free for safety.</li>
              <li>Runners must stay on the marked course at all times.</li>
              <li>No bicycles or scooters on the course.</li>
              <li>Littering on the course may result in disqualification.</li>
              <li>Results will be posted online within 24 hours of race end.</li>
            </ul>
          </div>

          <div className="race-card">
            <h2 className="race-card-title">FAQ</h2>

            {faqItems.map(function (item) {
              return (
                <div key={item.question} className="race-faq-item">
                  <div className="race-faq-q">{item.question}</div>
                  <div className="race-faq-a">{item.answer}</div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="race-cta-box">
          <h2 className="race-cta-title">Ready to run?</h2>

          <p className="race-cta-text">
            Registration is free and takes less than 2 minutes.
          </p>

          <Link to="/register" className="race-cta-btn">
            Register Now
          </Link>
        </div>
      </div>
    </div>
  );
}

export default RaceInfo;

