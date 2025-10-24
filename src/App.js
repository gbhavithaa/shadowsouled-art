import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Homepage from './Homepage';
import Gallery from './Gallery';
import About from './About';
import Contact from './Contact'
import Painting from './Painting';
import Footer from './Footer';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white text-black flex flex-col">
        {/* Page content */}
        <div className='flex-grow'>
        
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/painting/:id" element={<Painting />} />
        </Routes>
      </div>

      <Footer />
      </div>  
    </Router>
  );
}

export default App;