import './Dashboard.css';

function Dashboard() {
  return (
    <div className="dash-container">
      <h1 className="dash-title">Welcome back, Runner! 👋</h1>
      <p className="dash-subtitle">Here's your registration summary for the June 19th 5K.</p>

      {/* Profile Card */}
      <div className="dash-card">
        <h2 className="dash-card-title">👤 My Profile</h2>
        <div className="dash-row"><span className="dash-label">Name</span><span>Pablo Aguilar</span></div>
        <div className="dash-row"><span className="dash-label">Email</span><span>pablo@email.com</span></div>
        <div className="dash-row"><span className="dash-label">Age</span><span>21</span></div>
        <div className="dash-row"><span className="dash-label">Emergency Phone</span><span>(843) 555-0000</span></div>
        <div className="dash-row"><span className="dash-label">Team</span><span>FastFeet22</span></div>
        <div className="dash-row"><span className="dash-label">Race Date</span><span>June 19, 2025</span></div>
        <div className="dash-row"><span className="dash-label">Wave</span><span>Wave A — 8:00 AM</span></div>
      </div>

      {/* Team Card */}
      <div className="dash-card">
        <h2 className="dash-card-title">👥 My Team — FastFeet22</h2>
        <p className="dash-team-note">You have 3 teammates registered for this race.</p>
        <div className="dash-team-list">
          {[
            { initials: 'PA', name: 'Pablo Aguilar', you: true },
            { initials: 'JR', name: 'James Rivera' },
            { initials: 'ML', name: 'Maria Lopez' },
            { initials: 'SK', name: 'Sam Kim' },
          ].map((member) => (
            <div key={member.name} className="dash-member-pill">
              <div className="dash-avatar">{member.initials}</div>
              <span className="dash-member-name">
                {member.name}
                {member.you && <span className="dash-you-tag"> (You)</span>}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;

