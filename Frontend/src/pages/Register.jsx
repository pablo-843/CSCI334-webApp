import { useState } from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/5kpic.png';

function Register() {

  const [form, setForm] = useState({
    name: '',
    email: '',
    age: '',
    emergencyPhone: '',
    password: '',
    teamName: '',
  });

  const [errors, setErrors] = useState([]);
  const [fieldErrors, setFieldErrors] = useState({});
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  // One function handles all input changes
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
    setFieldErrors({ ...fieldErrors, [e.target.name]: false });
  }

  // Check for problems before sending to server
  function validate() {
    const problems = [];
    const flagged = {};

    if (!form.name.trim()) {
      problems.push('Name is required.');
      flagged.name = true;
    }

    if (!form.email.includes('@')) {
      problems.push('Email address is not valid.');
      flagged.email = true;
    }

    if (!form.age || Number(form.age) < 1) {
      problems.push('Age is required.');
      flagged.age = true;
    }

    if (!form.emergencyPhone.trim()) {
      problems.push('Emergency phone number is required.');
      flagged.emergencyPhone = true;
    }

    if (form.password.length < 8) {
      problems.push('Password must be at least 8 characters.');
      flagged.password = true;
    }

    if (form.teamName && /[^A-Za-z0-9]/.test(form.teamName)) {
      problems.push('Team name may only contain letters and numbers.');
      flagged.teamName = true;
    }

    return { problems, flagged };
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSuccess(false);

    const { problems, flagged } = validate();

    if (problems.length > 0) {
      setErrors(problems);
      setFieldErrors(flagged);
      return;
    }

    setErrors([]);
    setFieldErrors({});
    setLoading(true);

    try {
      const response = await fetch('http://localhost:5152/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          age: Number(form.age),
          emergencyPhone: form.emergencyPhone.trim(),
          password: form.password,
          teamName: form.teamName.trim(),
        }),
      });

      if (response.ok) {
        setSuccess(true);
        setForm({ name: '', email: '', age: '', emergencyPhone: '', password: '', teamName: '' });
      } else {
        setErrors(['There was a problem creating your account. Please try again.']);
      }
    } catch {
      setErrors(['Could not connect to the server. Please check your connection.']);
    }

    setLoading(false);
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>

        <img src={logo} alt="Run for Bright Futures" style={styles.logo} />
        <h2 style={styles.title}>Create Your Account</h2>
        <p style={styles.subtitle}>Register to run in the June 19th charity 5K — it's free!</p>

        {/* Error box — only shows when there are problems */}
        {errors.length > 0 && (
          <div style={styles.errorBox}>
            <strong>⚠️ Please fix the following:</strong>
            <ul style={{ marginTop: 8, paddingLeft: 20 }}>
              {errors.map((err, i) => <li key={i}>{err}</li>)}
            </ul>
          </div>
        )}

        {/* Success message */}
        {success && (
          <div style={styles.successBox}>
            ✅ Account created!{' '}
            <Link to="/login" style={{ color: '#1E8C5A', fontWeight: 700 }}>
              Click here to log in.
            </Link>
          </div>
        )}

        <form onSubmit={handleSubmit} style={styles.form}>

          <div style={styles.field}>
            <label style={styles.label}>Full Name</label>
            <input
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              style={{ ...styles.input, ...(fieldErrors.name ? styles.inputError : {}) }}
            />
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Email Address</label>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              style={{ ...styles.input, ...(fieldErrors.email ? styles.inputError : {}) }}
            />
          </div>

          {/* Age and Emergency Phone side by side */}
          <div style={styles.row}>
            <div style={styles.field}>
              <label style={styles.label}>Age</label>
              <input
                name="age"
                type="number"
                value={form.age}
                onChange={handleChange}
                style={{ ...styles.input, ...(fieldErrors.age ? styles.inputError : {}) }}
              />
            </div>
            <div style={styles.field}>
              <label style={styles.label}>Emergency Phone</label>
              <input
                name="emergencyPhone"
                type="tel"
                placeholder="(843) 555-0000"
                value={form.emergencyPhone}
                onChange={handleChange}
                style={{ ...styles.input, ...(fieldErrors.emergencyPhone ? styles.inputError : {}) }}
              />
            </div>
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Password</label>
            <input
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              style={{ ...styles.input, ...(fieldErrors.password ? styles.inputError : {}) }}
            />
          </div>

          <div style={styles.field}>
            <label style={styles.label}>
              Team Name{' '}
              <span style={{ color: '#7A839A', fontWeight: 400 }}>(optional — letters & numbers only)</span>
            </label>
            <input
              name="teamName"
              type="text"
              placeholder="e.g. FastFeet22"
              value={form.teamName}
              onChange={handleChange}
              style={{ ...styles.input, ...(fieldErrors.teamName ? styles.inputError : {}) }}
            />
          </div>

          <button type="submit" disabled={loading} style={styles.button}>
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>

        </form>

        <p style={styles.footer}>
          Already have an account?{' '}
          <Link to="/login" style={{ color: '#FF6B4A', fontWeight: 600 }}>
            Log in here
          </Link>
        </p>

      </div>
    </div>
  );
}

const styles = {
  page: {
    background: '#FFF9F5',
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '40px 20px',
  },
  card: {
    background: '#fff',
    borderRadius: 16,
    padding: '42px 48px',
    boxShadow: '0 4px 30px rgba(0,0,0,0.1)',
    width: '100%',
    maxWidth: 560,
  },
  logo: {
    width: 80,
    height: 80,
    borderRadius: 12,
    objectFit: 'cover',
    display: 'block',
    margin: '0 auto 16px',
  },
  title: {
    textAlign: 'center',
    fontSize: 26,
    color: '#1A2744',
    marginBottom: 6,
  },
  subtitle: {
    textAlign: 'center',
    color: '#7A839A',
    fontSize: 14,
    marginBottom: 24,
  },
  errorBox: {
    background: '#FFF0EE',
    border: '1px solid #FFBDB5',
    borderRadius: 8,
    padding: '14px 16px',
    marginBottom: 20,
    color: '#D93025',
    fontSize: 13,
  },
  successBox: {
    background: '#EDFAF3',
    border: '1px solid #A3DBBF',
    borderRadius: 8,
    padding: '14px 16px',
    marginBottom: 20,
    color: '#1E8C5A',
    fontSize: 13,
    fontWeight: 600,
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: 16,
  },
  row: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 16,
  },
  field: {
    display: 'flex',
    flexDirection: 'column',
    gap: 6,
  },
  label: {
    fontSize: 13,
    fontWeight: 600,
    color: '#1A2744',
  },
  input: {
    border: '1.5px solid #ddd',
    borderRadius: 8,
    padding: '11px 14px',
    fontSize: 14,
    outline: 'none',
    width: '100%',
    boxSizing: 'border-box',
  },
  inputError: {
    borderColor: '#D93025',
    background: '#FFF5F4',
  },
  button: {
    background: '#FF6B4A',
    color: '#fff',
    border: 'none',
    padding: 13,
    borderRadius: 10,
    fontSize: 15,
    fontWeight: 600,
    cursor: 'pointer',
    marginTop: 4,
    width: '100%',
  },
  footer: {
    textAlign: 'center',
    marginTop: 20,
    fontSize: 13,
    color: '#7A839A',
  },
};

export default Register;
