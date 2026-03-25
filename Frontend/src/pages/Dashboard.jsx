function Dashboard() {
  return (
    <div style={styles.page}>
      <h1 style={styles.heading}>Welcome back, Runner! 👋</h1>
      <p style={styles.sub}>Here's your registration summary for the June 19th 5K.</p>
 
      {/* Profile Card */}
      <div style={styles.card}>
        <h2 style={styles.cardTitle}>👤 My Profile</h2>
        <div style={styles.infoRow}><span style={styles.infoLabel}>Name</span><span>Pablo Aguilar</span></div>
        <div style={styles.infoRow}><span style={styles.infoLabel}>Email</span><span>pablo@email.com</span></div>
        <div style={styles.infoRow}><span style={styles.infoLabel}>Age</span><span>21</span></div>
        <div style={styles.infoRow}><span style={styles.infoLabel}>Emergency Phone</span><span>(843) 555-0000</span></div>
        <div style={styles.infoRow}><span style={styles.infoLabel}>Team</span><span>FastFeet22</span></div>
        <div style={styles.infoRow}><span style={styles.infoLabel}>Race Date</span><span>June 19, 2025</span></div>
        <div style={styles.infoRow}><span style={styles.infoLabel}>Wave</span><span>Wave A — 8:00 AM</span></div>
      </div>
 
      {/* Team Card */}
      <div style={styles.card}>
        <h2 style={styles.cardTitle}>👥 My Team — FastFeet22</h2>
        <p style={styles.teamNote}>You have 3 teammates registered for this race.</p>
        <div style={styles.teamList}>
          {[
            { initials: 'PA', name: 'Pablo Aguilar', you: true },
            { initials: 'JR', name: 'James Rivera' },
            { initials: 'ML', name: 'Maria Lopez' },
            { initials: 'SK', name: 'Sam Kim' },
          ].map((member) => (
            <div key={member.name} style={styles.teamPill}>
              <div style={styles.avatar}>{member.initials}</div>
              <span style={{ fontSize: 14 }}>
                {member.name}
                {member.you && <span style={{ color: '#7A839A', fontSize: 12 }}> (You)</span>}
              </span>
            </div>
          ))}
        </div>
      </div>
 
    </div>
  );
}
 
const styles = {
  page: {
    maxWidth: 700,
    margin: '40px auto',
    padding: '0 20px 60px',
  },
  heading: {
    fontSize: 28,
    color: '#1A2744',
    marginBottom: 6,
  },
  sub: {
    color: '#7A839A',
    fontSize: 15,
    marginBottom: 28,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 28,
    boxShadow: '0 2px 12px rgba(0,0,0,0.07)',
    marginBottom: 24,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: 700,
    color: '#1A2744',
    marginBottom: 18,
    marginTop: 0,
  },
  infoRow: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '10px 0',
    borderBottom: '1px solid #F2F0ED',
    fontSize: 14,
    color: '#333',
  },
  infoLabel: {
    fontWeight: 600,
    color: '#1A2744',
  },
  teamNote: {
    color: '#7A839A',
    fontSize: 13,
    marginBottom: 16,
    marginTop: 0,
  },
  teamList: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: 10,
  },
  teamPill: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#F2F0ED',
    borderRadius: 8,
    padding: '8px 14px',
  },
  avatar: {
    width: 30,
    height: 30,
    borderRadius: '50%',
    backgroundColor: '#FF8F74',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 11,
    fontWeight: 700,
    color: '#1A2744',
  },
};
 
export default Dashboard;
 
