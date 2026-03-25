import { Link } from 'react-router-dom';
import runmap from '../assets/runmap.png';

function RaceInfo() {
  return (
    <div style={styles.page}>

      {/* Hero Banner */}
      <div style={styles.hero}>
        <div style={styles.heroBadge}>📅 June 19, 2025 · Park Circle, North Charleston, SC</div>
        <h1 style={styles.heroTitle}>Run Like the Wind Charity 5K</h1>
        <p style={styles.heroSub}>
          A community-powered 5K run raising funds to bring after-school
          sports programs to underprivileged youth across the Lowcountry.
        </p>
        <Link to="/register" style={styles.heroBtn}>Register Now — It's Free!</Link>
      </div>

      {/* Quick Info Bar */}
      <div style={styles.infoBar}>
        {[
          { icon: '📍', label: 'Location', value: 'Park Circle, North Charleston' },
          { icon: '🗓️', label: 'Date', value: 'June 19, 2025' },
          { icon: '⏰', label: 'Start Time', value: '8:00 AM' },
          { icon: '🏃', label: 'Distance', value: '5K (3.1 miles)' },
          { icon: '💰', label: 'Entry Fee', value: 'Free' },
          { icon: '👕', label: 'T-Shirt', value: 'First 200 runners' },
        ].map((item) => (
          <div key={item.label} style={styles.infoItem}>
            <div style={styles.infoIcon}>{item.icon}</div>
            <div style={styles.infoLabel}>{item.label}</div>
            <div style={styles.infoValue}>{item.value}</div>
          </div>
        ))}
      </div>

      <div style={styles.content}>

        {/* Our Story */}
        <div style={styles.card}>
          <h2 style={styles.cardTitle}>❤️ Our Story & Mission</h2>

          <p style={styles.text}>
            Run Like the Wind Charity was founded in 2019 by a group of Charleston-area
            families who lost loved ones to cancer. What started as a way to honor those
            they lost quickly grew into a powerful community movement, with runners showing
            up every year to fight back against a disease that has touched nearly every
            family in the Lowcountry.
          </p>

          <p style={styles.text}>
            Our annual 5K started as a small neighborhood jog with 40 participants. Today
            it draws over 500 runners from across South Carolina and has raised more than
            <strong> $180,000</strong> for cancer research and patient support programs
            at the Medical University of South Carolina (MUSC) in Charleston.
          </p>

          <p style={styles.text}>
            Every dollar raised goes directly toward funding clinical trials, supporting
            local cancer patients with transportation and care costs, and expanding
            early detection programs in underserved communities across the state.
            <strong> This year's goal is $50,000</strong> — enough to fund a full year
             of research at MUSC's oncology department.
          </p>
        </div>

        {/* Course Map */}
        <div style={styles.card}>
          <h2 style={styles.cardTitle}>🗺️ Course Map — Park Circle, North Charleston</h2>
          <p style={styles.text}>
            The course runs through the beautiful Park Circle neighborhood — flat, fast,
            and family-friendly. Water stations are located at Mile 1 and Mile 2.
          </p>

          <img
            src={runmap}
            alt="Park Circle 5K course map"
            style={{ width: '100%', borderRadius: 12, marginTop: 12 }}
          />

          <div style={styles.courseDetails}>
            <div style={styles.courseItem}>🏁 <strong>Start & Finish:</strong> Park Circle Rec Center, 1095 Montague Ave</div>
            <div style={styles.courseItem}>💧 <strong>Water Station 1:</strong> North Park Blvd at Mile 1</div>
            <div style={styles.courseItem}>💧 <strong>Water Station 2:</strong> Spruill Ave at Mile 2</div>
          </div>
        </div>

        {/* Race Day Schedule */}
        <div style={styles.card}>
          <h2 style={styles.cardTitle}>📋 Race Day Schedule</h2>
          <div style={styles.scheduleTable}>
            {[
              { time: '6:30 AM', event: 'Venue opens — setup and warmup area available' },
              { time: '7:00 AM', event: 'Packet pickup & bib distribution opens' },
              { time: '7:30 AM', event: 'Group warm-up led by local coaches' },
              { time: '7:50 AM', event: 'Opening remarks & charity mission speech' },
              { time: '8:00 AM', event: '🏁 Race starts — Wave A (competitive runners)' },
              { time: '8:10 AM', event: '🏁 Race starts — Wave B (casual & family runners)' },
              { time: '8:30 AM', event: 'First finishers expected — finish line open' },
              { time: '9:30 AM', event: 'Course closes' },
              { time: '10:00 AM', event: '🏆 Awards ceremony & raffle prizes' },
              { time: '10:30 AM', event: 'Post-race food, music & community fair' },
            ].map((item) => (
              <div key={item.time} style={styles.scheduleRow}>
                <span style={styles.scheduleTime}>{item.time}</span>
                <span style={styles.scheduleEvent}>{item.event}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Two column — Rules + FAQ */}
        <div style={styles.twoCol}>

          <div style={styles.card}>
            <h2 style={styles.cardTitle}>📜 Race Rules</h2>
            <ul style={styles.list}>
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

          <div style={styles.card}>
            <h2 style={styles.cardTitle}>❓ FAQ</h2>
            {[
              { q: 'Is there a registration fee?', a: 'No — the race is completely free to enter.' },
              { q: 'Do I need to be a runner?', a: 'Not at all. Walkers and strollers are welcome in Wave B.' },
              { q: 'What do I get for registering?', a: 'A race bib, finisher certificate, and a t-shirt for the first 200 runners.' },
              { q: 'Is there an age minimum?', a: 'No minimum age. Kids under 12 must be accompanied by an adult.' },
              { q: 'What if it rains?', a: 'The race runs rain or shine. Only severe lightning will cause a delay.' },
              { q: 'Where do results get posted?', a: 'Results are posted on this website within 24 hours of the race.' },
            ].map((item) => (
              <div key={item.q} style={styles.faqItem}>
                <div style={styles.faqQ}>{item.q}</div>
                <div style={styles.faqA}>{item.a}</div>
              </div>
            ))}
          </div>

        </div>

        {/* CTA */}
        <div style={styles.ctaBox}>
          <h2 style={{ color: '#fff', marginBottom: 8 }}>Ready to run?</h2>
          <p style={{ color: 'rgba(255,255,255,0.8)', marginBottom: 24 }}>
            Registration is free and takes less than 2 minutes.
          </p>
          <Link to="/register" style={styles.ctaBtn}>Register Now</Link>
        </div>

      </div>
    </div>
  );
}

const styles = {
  page: 
  {
    backgroundColor: '#FFF9F5',
    minHeight: '100vh',
    paddingBottom: 60,
  },

  hero: 
  {
    background: 'linear-gradient(135deg, #1A2744 0%, #253460 100%)',
    padding: '70px 24px',
    textAlign: 'center',
  },

  heroBadge: 
  {
    display: 'inline-block',
    background: 'rgba(255,107,74,0.2)',
    border: '1px solid rgba(255,107,74,0.5)',
    color: '#FF8F74',
    fontSize: 13,
    fontWeight: 600,
    padding: '5px 16px',
    borderRadius: 20,
    marginBottom: 20,
  },

  heroTitle: 
  {
    color: '#fff',
    fontSize: 46,
    fontWeight: 800,
    marginBottom: 16,
    marginTop: 0,
  },

  heroSub: 
  {
    color: 'rgba(255,255,255,0.75)',
    fontSize: 17,
    maxWidth: 560,
    margin: '0 auto 28px',
    lineHeight: 1.6,
  },

  heroBtn: 
  {
    display: 'inline-block',
    backgroundColor: '#FF6B4A',
    color: '#fff',
    padding: '14px 32px',
    borderRadius: 10,
    fontWeight: 700,
    fontSize: 15,
    textDecoration: 'none',
  },

  infoBar: 
  {
    backgroundColor: '#1A2744',
    display: 'flex',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: 0,
  },

  infoItem: 
  {
    padding: '18px 28px',
    textAlign: 'center',
    borderRight: '1px solid rgba(255,255,255,0.1)',
  },

  infoIcon:
  {
    fontSize: 20,
    marginBottom: 4,
  },

  infoLabel: 
  {
    color: 'rgba(255,255,255,0.5)',
    fontSize: 11,
    textTransform: 'uppercase',
    letterSpacing: '0.06em',
  },

  infoValue: 
  {
    color: '#fff',
    fontWeight: 700,
    fontSize: 14,
    marginTop: 2,
  },

  content:
  {
    maxWidth: 1000,
    margin: '0 auto',
    padding: '40px 20px 0',
    display: 'flex',
    flexDirection: 'column',
    gap: 24,
  },

  card: 
  {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 32,
    boxShadow: '0 2px 12px rgba(0,0,0,0.07)',
  },

  cardTitle:
  {
    fontSize: 20,
    fontWeight: 700,
    color: '#1A2744',
    marginTop: 0,
    marginBottom: 16,
  },

  text: 
  {
    color: '#444',
    lineHeight: 1.75,
    marginBottom: 12,
    fontSize: 15,
  },

  courseDetails: 
  {
    marginTop: 16,
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
  },

  courseItem: 
  {
    fontSize: 14,
    color: '#444',
    padding: '6px 0',
    borderBottom: '1px solid #F2F0ED',
  },

  scheduleTable: 
  {
    display: 'flex',
    flexDirection: 'column',
    gap: 0,
  },

  scheduleRow: 
  {
    display: 'flex',
    alignItems: 'center',
    padding: '12px 0',
    borderBottom: '1px solid #F2F0ED',
    gap: 20,
  },

  scheduleTime: 
  {
    minWidth: 80,
    fontWeight: 700,
    fontSize: 13,
    color: '#FF6B4A',
  },

  scheduleEvent: 
  {
    fontSize: 14,
    color: '#333',
  },

  twoCol: 
  {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 24,
  },
  list: 
  {
    color: '#444',
    lineHeight: 2,
    fontSize: 14,
    paddingLeft: 20,
    margin: 0,
  },

  faqItem: 
  {
    padding: '10px 0',
    borderBottom: '1px solid #F2F0ED',
  },

  faqQ: 
  {
    fontWeight: 700,
    color: '#1A2744',
    fontSize: 14,
    marginBottom: 4,
  },

  faqA: 
  {
    color: '#666',
    fontSize: 13,
    lineHeight: 1.6,
  },

  awardsGrid: 
  {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 16,
    marginTop: 16,
  },

  awardCard:
  {
    backgroundColor: '#FFF9F5',
    borderRadius: 10,
    padding: 16,
    border: '1px solid #FFD9C0',
  },

  awardPlace: 
  {
    fontWeight: 700,
    fontSize: 15,
    color: '#1A2744',
    marginBottom: 6,
  },

  awardPrize: 
  {
    fontSize: 13,
    color: '#666',
  },

  ctaBox: 
  {
    background: 'linear-gradient(135deg, #FF6B4A, #E0472A)',
    borderRadius: 14,
    padding: '48px 32px',
    textAlign: 'center',
  },

  ctaBtn: 
  {
    display: 'inline-block',
    backgroundColor: '#fff',
    color: '#FF6B4A',
    padding: '14px 36px',
    borderRadius: 10,
    fontWeight: 700,
    fontSize: 15,
    textDecoration: 'none',
  },
};

export default RaceInfo;