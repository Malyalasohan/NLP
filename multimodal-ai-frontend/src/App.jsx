import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/layout/Navbar';
import Hero from './pages/Hero';
import Caption from './pages/Caption';
import Results from './pages/Results';
import Gallery from './pages/Gallery';
import Architecture from './pages/Architecture';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-space-black">
        <Navbar />
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<Hero />} />
            <Route path="/caption" element={<Caption />} />
            <Route path="/results" element={<Results />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/architecture" element={<Architecture />} />
          </Routes>
        </AnimatePresence>
      </div>
    </Router>
  );
}

export default App;
