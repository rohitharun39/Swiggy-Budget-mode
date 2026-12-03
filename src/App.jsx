import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import './styles/global.css';

function AnnouncementBar() {
  return (
    <div style={{background: '#000', color: '#fff', fontSize: '10px', fontWeight: 800, padding: '12px 0', textAlign: 'center'}}>
      FREE UK DELIVERY OVER £75 • 30-DAY RETURNS • AUTUMN '26 ARRIVALS DROPPING WEEKLY
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AnnouncementBar />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
      <Footer />
    </Router>
  );
}
