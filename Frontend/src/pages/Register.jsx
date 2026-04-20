import { useState } from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/5kpic.png';
import './Register.css';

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
    <div className="signup-page">
      <div className="signup-card">

        <img src={logo} alt="Run for Bright Futures" className="signup-logo" />
        <h2 className="signup-title">Create Your Account</h2>
        <p className="signup-subtitle">Register to run in the June 19th charity 5K — it's free!</p>

        {/* Error box — only shows when there are problems */}
        {errors.length > 0 && (
          <div className="signup-error-box">
            <strong>⚠️ Please fix the following:</strong>
            <ul className="signup-error-list">
              {errors.map((err, i) => <li key={i}>{err}</li>)}
            </ul>
          </div>
        )}

        {/* Success message */}
        {success && (
          <div className="signup-success-box">
            ✅ Account created!{' '}
            <Link to="/login" className="signup-success-link">
              Click here to log in.
            </Link>
          </div>
        )}

        <form onSubmit={handleSubmit} className="signup-form">

          <div className="signup-field">
            <label className="signup-label">Full Name</label>
            <input
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              className={`signup-input${fieldErrors.name ? ' signup-input-error' : ''}`}
            />
          </div>

          <div className="signup-field">
            <label className="signup-label">Email Address</label>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              className={`signup-input${fieldErrors.email ? ' signup-input-error' : ''}`}
            />
          </div>

          {/* Age and Emergency Phone side by side */}
          <div className="signup-row">
            <div className="signup-field">
              <label className="signup-label">Age</label>
              <input
                name="age"
                type="number"
                value={form.age}
                onChange={handleChange}
                className={`signup-input${fieldErrors.age ? ' signup-input-error' : ''}`}
              />
            </div>
            <div className="signup-field">
              <label className="signup-label">Emergency Phone</label>
              <input
                name="emergencyPhone"
                type="tel"
                placeholder="(843) 555-0000"
                value={form.emergencyPhone}
                onChange={handleChange}
                className={`signup-input${fieldErrors.emergencyPhone ? ' signup-input-error' : ''}`}
              />
            </div>
          </div>

          <div className="signup-field">
            <label className="signup-label">Password</label>
            <input
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              className={`signup-input${fieldErrors.password ? ' signup-input-error' : ''}`}
            />
          </div>

          <div className="signup-field">
            <label className="signup-label">
              Team Name{' '}
              <span className="signup-team-note">(optional — letters & numbers only)</span>
            </label>
            <input
              name="teamName"
              type="text"
              placeholder="e.g. FastFeet22"
              value={form.teamName}
              onChange={handleChange}
              className={`signup-input${fieldErrors.teamName ? ' signup-input-error' : ''}`}
            />
          </div>

          <button type="submit" disabled={loading} className="signup-button">
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>

        </form>

        <p className="signup-footer">
          Already have an account?{' '}
          <Link to="/login" className="signup-footer-link">
            Log in here
          </Link>
        </p>

      </div>
    </div>
  );
}

export default Register;

