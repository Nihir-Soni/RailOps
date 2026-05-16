import { useNavigate } from 'react-router-dom';

const TrainCard = ({ train, searchParams }) => {
  const navigate = useNavigate();

  const handleBook = () => {
    // Navigate to booking page with selected train and search params
    navigate('/book', { state: { train, searchParams } });
  };

  const handleViewRoute = () => {
    navigate(`/trains/${train.train_id}/route`);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow duration-200">
      <div className="bg-gray-50 px-6 py-4 border-b border-gray-200 flex justify-between items-center">
        <div>
          <h3 className="text-lg font-bold text-gray-900">{train.train_name}</h3>
          <p className="text-sm text-gray-500">Train No: <span className="font-semibold text-brand-orange">{train.train_number}</span></p>
        </div>
        <button 
          onClick={handleViewRoute}
          className="text-sm font-medium text-brand-blue hover:text-blue-800 underline flex items-center gap-1"
        >
          View Route
        </button>
      </div>
      
      <div className="p-6">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-6">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded">Class: {train.class}</span>
            </div>
            <div className="flex justify-between items-center mt-4">
              <div className="text-center">
                <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Available</p>
                <p className={`text-2xl font-bold ${train.available_seats > 0 ? 'text-green-600' : 'text-red-500'}`}>
                  {train.available_seats}
                </p>
              </div>
              <div className="h-10 w-px bg-gray-200 mx-4"></div>
              <div className="text-center">
                <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Booked</p>
                <p className="text-xl font-semibold text-gray-700">{train.booked_seats}</p>
              </div>
              <div className="h-10 w-px bg-gray-200 mx-4"></div>
              <div className="text-center">
                <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Total</p>
                <p className="text-xl font-semibold text-gray-700">{train.total_seats}</p>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col items-end gap-3 border-t sm:border-t-0 sm:border-l border-gray-100 pt-4 sm:pt-0 sm:pl-6">
            <div className="text-right">
              <p className="text-xs text-gray-500 uppercase tracking-wider">Status</p>
              {train.available_seats > 0 ? (
                <span className="inline-flex items-center text-sm font-medium text-green-600">
                  <svg className="w-4 h-4 mr-1.5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                  Available
                </span>
              ) : (
                <span className="inline-flex items-center text-sm font-medium text-orange-500">
                  <svg className="w-4 h-4 mr-1.5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" clipRule="evenodd" /></svg>
                  Waitlist
                </span>
              )}
            </div>
            <button 
              onClick={handleBook}
              className="btn-primary w-full sm:w-auto px-6 py-2 shadow-sm"
            >
              Book Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrainCard;
