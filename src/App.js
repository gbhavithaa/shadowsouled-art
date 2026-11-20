import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Homepage from './Homepage';
import About from './About';
import Contact from './Contact'
import Footer from './Footer';
import CollectionPage from './CollectionPage';
import ProductPage from './ProductPage';
import AdminApp from './admin/AdminApp';

function AppContent() {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');
  const [showStatement, setShowStatement] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    const timer = window.setTimeout(() => setShowStatement(false), 3200);
    return () => window.clearTimeout(timer);
  }, []);

  return (
      <div className="app-shell">
        <div className={`authorship-screen ${showStatement ? 'authorship-screen--visible' : 'authorship-screen--hidden'}`} aria-hidden={!showStatement}>
          <div className="authorship-screen__line" />
          <p className="authorship-screen__eyebrow">A note from the artist</p>
          <h1>No AI is ever used in my work.</h1>
          <p className="authorship-screen__credit">Just an artist, his materials, and the work of his hands.</p>
          <div className="authorship-screen__line" />
        </div>
        <div className="app-content">
        <Routes>
          <Route path="/admin/*" element={<AdminApp />} />
          <Route path="/" element={<Homepage />} />
          <Route path="/:type" element={<CollectionPage />} />
          <Route path="/:type/:id" element={<ProductPage />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
        </div>
        {!isAdmin && <Footer />}
      </div>
  );
}

function App() { return <Router><AppContent /></Router>; }

export default App;
