import { Link } from 'react-router-dom';

function Home() {
  return (
    <div style={{ padding: '40px' }}>
      <h1>Welcome to the Sample App</h1>
      <p>
        This is the home page for the{' '}
        <a href="https://www.railstutorial.org/">Ruby on Rails Tutorial</a>{' '}
        sample application.
      </p>
      <Link to="/signup">Sign up now!</Link>
      <br /><br />
      <img
        src="https://upload.wikimedia.org/wikipedia/commons/4/4d/Cat_November_2010-1a.jpg"
        alt="cute cat"
        style={{ width: '400px' }}
      />
    </div>
  );
}

export default Home;