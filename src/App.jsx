import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import About from './pages/About';
import MutualFunds from './pages/MutualFunds';
import Contact from './pages/Contact';
import Insurance from './pages/Insurance';
import Taxation from './pages/Taxation';
import Downloads from './pages/Downloads';
import Login from './pages/Login';
import Signup from './pages/Signup';
import InvestOnline from './pages/InvestOnline';
import AboutMutualFund from './pages/AboutMutualFund';
import HowToStart from './pages/HowToStart';
import PrivacyPolicy from './pages/PrivacyPolicy';
import Disclaimer from './pages/Disclaimer';
import CommissionDisclosure from './pages/CommissionDisclosure';

function App() {
  return (
    <Router>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/mutual-funds" element={<MutualFunds />} />
          <Route path="/mutual-funds/invest-online" element={<InvestOnline />} />
          <Route path="/mutual-funds/about" element={<AboutMutualFund />} />
          <Route path="/mutual-funds/how-to-start" element={<HowToStart />} />
          <Route path="/insurance" element={<Insurance />} />
          <Route path="/services/taxation" element={<Taxation />} />
          <Route path="/downloads" element={<Downloads />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* Footer Pages */}
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/disclaimer" element={<Disclaimer />} />
          <Route path="/commission-disclosure" element={<CommissionDisclosure />} />

          {/* Fallback to Home for now */}
          <Route path="*" element={<Home />} />
        </Routes>
      </MainLayout>
    </Router>
  );
}

export default App;