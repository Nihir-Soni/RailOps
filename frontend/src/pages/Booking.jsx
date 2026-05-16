import { useState, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import axios from '../api/axios';

const Booking = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { train, searchParams } = location.state || {};

  const [passengers, setPassengers] = useState([{ name: '', age: '', gender: 'M' }]);
  const [fareBreakdown, setFareBreakdown] = useState(null);
  const [loading, setLoading] = useState(false);
  const [calculatingFare, setCalculatingFare] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!train || !searchParams) {
      navigate('/search');
      return;
    }
    // Calculate fare when component mounts or passengers change
    calculateFare();
  }, [passengers.length]);

  const calculateFare = async () => {
    setCalculatingFare(true);
    try {
      // Assuming GET /fare/calculate?src=&dst=&train_id=&class=
      const response = await axios.get('/fare/calculate', {
        params: {
          src: searchParams.src,
          dst: searchParams.dst,
          train_id: train.train_id,
          class: searchParams.class
        }
      });
      // The response is fare per passenger, multiply by number of passengers
      const baseFarePerPassenger = response.data.fare || 0;
      setFareBreakdown({
        perPassenger: baseFarePerPassenger,
        total: baseFarePerPassenger * passengers.length
      });
    } catch (err) {
      console.error('Failed to calculate fare', err);
    } finally {
      setCalculatingFare(false);
    }
  };

  const handlePassengerChange = (index, field, value) => {
    const newPassengers = [...passengers];
    newPassengers[index][field] = value;
    setPassengers(newPassengers);
  };

  const addPassenger = () => {
    if (passengers.length < 6) {
      setPassengers([...passengers, { name: '', age: '', gender: 'M' }]);
    }
  };

  const removePassenger = (index) => {
    if (passengers.length > 1) {
      const newPassengers = passengers.filter((_, i) => i !== index);
      setPassengers(newPassengers);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const bookingData = {
        train_id: train.train_id,
        journey_date: searchParams.date,
        class: searchParams.class,
        src_id: searchParams.src,
        dst_id: searchParams.dst,
        passengers: passengers
      };

      const response = await axios.post('/bookings', bookingData);
      
      // On success, redirect to PNR page
      navigate(`/pnr?pnr=${response.data.booking.pnr_number}`);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to complete booking');
      setLoading(false);
    }
  };

  if (!train) return null;

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <Link to="/search" className="text-brand-blue hover:underline text-sm font-medium">
          &larr; Back to Search
        </Link>
        <h1 className="text-2xl font-bold text-gray-900 mt-2">Passenger Details</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
                <h2 className="text-lg font-bold text-gray-900">Add Passengers</h2>
                <span className="text-sm text-gray-500">{passengers.length}/6 Passengers</span>
              </div>
              <div className="p-6 space-y-6">
                {passengers.map((p, index) => (
                  <div key={index} className="flex gap-4 items-start relative">
                    <div className="flex-1 grid grid-cols-12 gap-4">
                      <div className="col-span-12 sm:col-span-6">
                        <label className="block text-xs font-medium text-gray-700 mb-1">Name</label>
                        <input
                          type="text"
                          required
                          className="input-field"
                          placeholder="Passenger Name"
                          value={p.name}
                          onChange={(e) => handlePassengerChange(index, 'name', e.target.value)}
                        />
                      </div>
                      <div className="col-span-6 sm:col-span-3">
                        <label className="block text-xs font-medium text-gray-700 mb-1">Age</label>
                        <input
                          type="number"
                          required
                          min="1"
                          max="120"
                          className="input-field"
                          placeholder="Age"
                          value={p.age}
                          onChange={(e) => handlePassengerChange(index, 'age', e.target.value)}
                        />
                      </div>
                      <div className="col-span-6 sm:col-span-3">
                        <label className="block text-xs font-medium text-gray-700 mb-1">Gender</label>
                        <select
                          className="input-field"
                          value={p.gender}
                          onChange={(e) => handlePassengerChange(index, 'gender', e.target.value)}
                        >
                          <option value="M">Male</option>
                          <option value="F">Female</option>
                          <option value="O">Other</option>
                        </select>
                      </div>
                    </div>
                    {passengers.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removePassenger(index)}
                        className="text-red-500 hover:text-red-700 mt-6"
                      >
                         <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                      </button>
                    )}
                  </div>
                ))}

                {passengers.length < 6 && (
                  <button
                    type="button"
                    onClick={addPassenger}
                    className="text-brand-blue hover:text-blue-800 font-medium text-sm flex items-center gap-1"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
                    Add Passenger
                  </button>
                )}
              </div>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md text-sm">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading || passengers.length === 0}
              className="w-full btn-primary py-3 text-lg font-bold shadow-sm disabled:opacity-50"
            >
              {loading ? 'Processing Booking...' : 'Proceed to Book'}
            </button>
          </form>
        </div>

        {/* Fare Summary Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden sticky top-20">
            <div className="bg-brand-blue px-6 py-4">
              <h2 className="text-lg font-bold text-white">Journey Summary</h2>
            </div>
            <div className="p-6">
              <div className="mb-4">
                <p className="text-sm text-gray-500 mb-1">Train</p>
                <p className="font-bold text-gray-900">{train.train_name} ({train.train_number})</p>
              </div>
              <div className="mb-4">
                <p className="text-sm text-gray-500 mb-1">Date & Class</p>
                <p className="font-semibold text-gray-900">{new Date(searchParams.date).toLocaleDateString()} | {searchParams.class}</p>
              </div>
              
              <div className="h-px bg-gray-200 my-4"></div>
              
              <h3 className="text-sm font-bold text-gray-900 mb-3 uppercase tracking-wider">Fare Breakdown</h3>
              
              {calculatingFare ? (
                <div className="animate-pulse flex space-x-4">
                  <div className="flex-1 space-y-4 py-1">
                    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex justify-between text-sm text-gray-600 mb-2">
                    <span>Base Fare (x{passengers.length})</span>
                    <span>₹{fareBreakdown?.total || 0}</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-600 mb-2">
                    <span>Convenience Fee</span>
                    <span>₹0</span>
                  </div>
                  <div className="h-px bg-gray-200 my-4"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base font-bold text-gray-900">Total Amount</span>
                    <span className="text-xl font-black text-brand-orange">₹{fareBreakdown?.total || 0}</span>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;
