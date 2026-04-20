import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './pages/Navigationbar';
import Home from './pages/Home';
import RaceInfo from './pages/RaceInfo.jsx';
import Register from './pages/Register';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Admin from './pages/Admin';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/raceinfo" element={<RaceInfo />} />
      </Routes>
    </Router>
  );
}

export default App;