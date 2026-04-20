import logo from '../assets/5kpic.png';
import './Login.css';

function Login() {
  return (
    <div className="login-container">
      <img src={logo} alt="Run Like the Wind Charity logo" className="login-logo-img" />
      <h1>Run Like the Wind Charity Login</h1>
      <p>This page is ready for your login form.</p>
    </div>
  );
}

export default Login;
