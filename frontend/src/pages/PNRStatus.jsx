import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import axios from '../api/axios';
import PNRCard from '../components/PNRCard';

const PNRStatus = () => {
  const [searchParams] = useSearchParams();
  const initialPnr = searchParams.get('pnr') || '';
  
  const [pnr, setPnr] = useState(initialPnr);
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Auto-search if PNR is in URL
  useEffect(() => {
    if (initialPnr && initialPnr.length === 10) {
      handleSearch(null, initialPnr);
    }
  }, [initialPnr]);

  const handleSearch = async (e, searchPnr = pnr) => {
    if (e) e.preventDefault();
    if (searchPnr.length !== 10) {
      setError('PNR must be 10 digits');
      return;
    }

    setLoading(true);
    setError('');
    setBooking(null);

    try {
      const response = await axios.get(`/bookings/pnr/${searchPnr}`);
      setBooking({ ...response.data.booking, passengers: response.data.passengers });
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to fetch PNR status or PNR not found');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="bg-gradient-to-r from-brand-blue to-blue-800 px-6 py-8">
          <h1 className="text-3xl font-bold text-white mb-2">Check PNR Status</h1>
          <p className="text-blue-100">Enter your 10-digit PNR number to get live booking details.</p>
        </div>
        
        <div className="p-6">
          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto">
            <input 
              type="text" 
              className="input-field flex-grow text-lg py-3 px-4 bg-gray-50 text-center tracking-[0.2em] font-mono font-bold" 
              placeholder="Enter 10-digit PNR" 
              value={pnr}
              onChange={(e) => setPnr(e.target.value.replace(/\D/g, '').slice(0, 10))}
              required
              pattern="\d{10}"
            />
            <button 
              type="submit" 
              className="btn-primary py-3 px-8 text-lg w-full sm:w-auto flex justify-center items-center gap-2"
              disabled={loading}
            >
              {loading ? (
                <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white"></div>
              ) : 'Search'}
            </button>
          </form>
          {error && <p className="mt-4 text-center text-red-500 font-medium">{error}</p>}
        </div>
      </div>

      {booking && (
        <div className="animate-fade-in-up">
          <PNRCard booking={booking} />
        </div>
      )}
    </div>
  );
};

export default PNRStatus;
