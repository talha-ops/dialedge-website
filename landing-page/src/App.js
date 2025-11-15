import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/landingpage';
import TollFreeOrigination from './pages/TollFreeOrigination';
import InboundOrigination from './pages/InboundOrigination';
import DIDServices from './pages/DIDServices';
import TollFreeTermination from './pages/TollFreeTermination';
import WholesaleTermination from './pages/WholesaleTermination';
import DialerTermination from './pages/DialerTermination';
import ContactUs from './pages/ContactUs';
import Pricing from './pages/Pricing';

function App() {
  return (
    <Router>
      <div className="app">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/toll-free-origination" element={<TollFreeOrigination />} />
          <Route path="/inbound-origination" element={<InboundOrigination />} />
          <Route path="/did-services" element={<DIDServices />} />
          <Route path="/toll-free-termination" element={<TollFreeTermination />} />
          <Route path="/wholesale-termination" element={<WholesaleTermination />} />
          <Route path="/dialer-termination" element={<DialerTermination />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/pricing" element={<Pricing />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
