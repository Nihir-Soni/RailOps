import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Home = () => {
  const [pnr, setPnr] = useState('');
  const navigate = useNavigate();

  const handlePnrSearch = (e) => {
    e.preventDefault();
    if (pnr.trim().length === 10) {
      // Pass PNR in query params or navigate to PNR status page
      // Here we assume PNRStatus component reads from URL or we could use state
      // For simplicity, we just redirect. A real app might have /pnr/:pnr
      navigate(`/pnr?pnr=${pnr}`);
    }
  };

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <div className="relative rounded-3xl overflow-hidden bg-brand-blue text-white shadow-xl border border-blue-900">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900 to-brand-blue opacity-90"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="relative z-10 px-6 py-16 sm:px-12 sm:py-24 lg:px-16 flex flex-col md:flex-row items-center">
          <div className="w-full md:w-3/5 md:pr-8 text-center md:text-left">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6">
              Modern train travel, <span className="text-brand-orange">simplified.</span>
            </h1>
            <p className="text-lg sm:text-xl text-blue-100 max-w-2xl mb-8 leading-relaxed">
              Experience the next generation of railway reservations. Lightning-fast search, dynamic waitlist promotion, and secure bookings.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Link to="/search" className="btn-primary text-center px-8 py-3 text-lg rounded-xl shadow-lg shadow-orange-500/30">
                Book a Ticket
              </Link>
              <a href="#pnr-check" className="bg-white/10 hover:bg-white/20 text-white border border-white/20 px-8 py-3 rounded-xl text-center text-lg font-medium transition-colors backdrop-blur-sm">
                Check PNR Status
              </a>
            </div>
          </div>
          <div className="hidden md:flex w-full md:w-2/5 justify-end mt-12 md:mt-0">
             {/* A stylish train illustration using SVG */}
             <svg className="w-full max-w-sm text-brand-orange opacity-90 drop-shadow-2xl transform hover:scale-105 transition-transform duration-500" viewBox="0 0 24 24" fill="currentColor">
               <path d="M12 2C8 2 4 2.5 4 6v9.5c0 1.5.5 2.5 1.5 3.5L4 21v1h4v-1l1.5-1.5h5L16 21v1h4v-1l-1.5-2c1-1 1.5-2 1.5-3.5V6c0-3.5-4-4-8-4zM7.5 17c-.83 0-1.5-.67-1.5-1.5S6.67 14 7.5 14s1.5.67 1.5 1.5S8.33 17 7.5 17zm9 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm-8-7V6h7v4h-7z" />
             </svg>
          </div>
        </div>
      </div>

      {/* Widgets Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8" id="pnr-check">
        
        {/* PNR Widget */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 hover:shadow-md transition-shadow">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-orange-100 p-2.5 rounded-lg text-brand-orange">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" /></svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900">PNR Status</h2>
          </div>
          <p className="text-gray-600 mb-6">Enter your 10-digit PNR number to check current booking status, seat confirmation, and more.</p>
          <form onSubmit={handlePnrSearch} className="flex gap-3">
            <input 
              type="text" 
              className="input-field flex-grow text-lg py-3 px-4 shadow-inner bg-gray-50 focus:bg-white" 
              placeholder="Enter 10-digit PNR" 
              value={pnr}
              onChange={(e) => setPnr(e.target.value.replace(/\D/g, '').slice(0, 10))}
              required
              pattern="\d{10}"
              title="PNR must be exactly 10 digits"
            />
            <button type="submit" className="btn-primary py-3 px-6 whitespace-nowrap text-lg shadow-sm">Check</button>
          </form>
        </div>

        {/* Feature Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-brand-lightBlue rounded-xl p-6 border border-blue-100/50">
            <div className="bg-white/60 w-10 h-10 rounded-full flex items-center justify-center mb-4 text-brand-blue backdrop-blur-sm">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">Live Availability</h3>
            <p className="text-sm text-gray-600">Real-time seat counts with dynamic waitlist allocation system.</p>
          </div>
          <div className="bg-brand-lightOrange rounded-xl p-6 border border-orange-100/50">
             <div className="bg-white/60 w-10 h-10 rounded-full flex items-center justify-center mb-4 text-brand-orange backdrop-blur-sm">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">Secure Booking</h3>
            <p className="text-sm text-gray-600">Atomic database transactions ensure your seat is locked immediately.</p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Home;
