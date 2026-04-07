import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Programs from './pages/Programs';
import Advisors from './pages/Advisors';
import Partners from './pages/Partners';
import Apply from './pages/Apply';
import Contact from './pages/Contact';
import Academy from './pages/Academy';
import Marketplace from './pages/Marketplace';
import IdeaMarketplace from './pages/IdeaMarketplace';
import IdeaDetail from './pages/IdeaDetail';
import ChatBot from './components/ChatBot';
import NewsletterPopup from './components/NewsletterPopup';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/programs" element={<Programs />} />
            <Route path="/programs/partners" element={<Partners />} />
            <Route path="/advisors" element={<Advisors />} />
            <Route path="/advisors/experts" element={<Marketplace />} />
            <Route path="/ideas" element={<IdeaMarketplace />} />
            <Route path="/ideas/:id" element={<IdeaDetail />} />
            <Route path="/apply" element={<Apply />} />
            <Route path="/academy" element={<Academy />} />
            <Route path="/about/contact" element={<Contact />} />
          </Routes>
        </main>
        <ChatBot />
        <NewsletterPopup />
        <Footer />
      </div>
    </Router>
  );
}
