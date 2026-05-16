import { useState, useEffect } from 'react';
import axios from '../api/axios';
import TrainCard from '../components/TrainCard';

const Search = () => {
  const [stations, setStations] = useState([]);
  const [searchParams, setSearchParams] = useState(() => {
    const saved = localStorage.getItem('railops_searchParams');
    return saved ? JSON.parse(saved) : { src: '', dst: '', date: '', class: 'SL' };
  });
  const [trains, setTrains] = useState(() => {
    const saved = localStorage.getItem('railops_trains');
    return saved ? JSON.parse(saved) : [];
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [hasSearched, setHasSearched] = useState(() => {
    const saved = localStorage.getItem('railops_hasSearched');
    return saved ? JSON.parse(saved) : false;
  });

  useEffect(() => {
    localStorage.setItem('railops_searchParams', JSON.stringify(searchParams));
  }, [searchParams]);

  useEffect(() => {
    localStorage.setItem('railops_trains', JSON.stringify(trains));
  }, [trains]);

  useEffect(() => {
    localStorage.setItem('railops_hasSearched', JSON.stringify(hasSearched));
  }, [hasSearched]);

  const handleClear = () => {
    setSearchParams({ src: '', dst: '', date: '', class: 'SL' });
    setTrains([]);
    setHasSearched(false);
    localStorage.removeItem('railops_searchParams');
    localStorage.removeItem('railops_trains');
    localStorage.removeItem('railops_hasSearched');
    setError('');
  };

  useEffect(() => {
    // Fetch stations for dropdowns
    const fetchStations = async () => {
      try {
        const response = await axios.get('/stations');
        setStations(response.data.stations);
      } catch (err) {
        console.error('Failed to fetch stations', err);
      }
    };
    fetchStations();
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (searchParams.src === searchParams.dst) {
      setError('Source and destination cannot be the same');
      return;
    }

    setLoading(true);
    setError('');
    setHasSearched(true);

    try {
      const response = await axios.get('/trains/search', { params: searchParams });
      setTrains(response.data.trains);
    } catch (err) {
      setError(err.response?.data?.error || 'Search failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Search Header */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="bg-brand-blue px-6 py-8 sm:p-10">
          <h1 className="text-3xl font-bold text-white mb-2">Find your perfect train</h1>
          <p className="text-blue-100">Search routes, check availability, and book tickets instantly.</p>
        </div>

        <div className="p-6 sm:p-8">
          <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
            <div className="lg:col-span-1">
              <label className="block text-sm font-medium text-gray-700 mb-1">From</label>
              <select
                className="input-field"
                required
                value={searchParams.src}
                onChange={(e) => setSearchParams({ ...searchParams, src: e.target.value })}
              >
                <option value="" disabled>Select Station</option>
                {stations.map(st => (
                  <option key={st.station_id} value={st.station_id}>{st.station_code} - {st.city}</option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-1">
              <label className="block text-sm font-medium text-gray-700 mb-1">To</label>
              <select
                className="input-field"
                required
                value={searchParams.dst}
                onChange={(e) => setSearchParams({ ...searchParams, dst: e.target.value })}
              >
                <option value="" disabled>Select Station</option>
                {stations.map(st => (
                  <option key={st.station_id} value={st.station_id}>{st.station_code} - {st.city}</option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-1">
              <label className="block text-sm font-medium text-gray-700 mb-1">Journey Date</label>
              <input
                type="date"
                className="input-field"
                required
                min={new Date().toISOString().split('T')[0]}
                value={searchParams.date}
                onChange={(e) => setSearchParams({ ...searchParams, date: e.target.value })}
              />
            </div>

            <div className="lg:col-span-1">
              <label className="block text-sm font-medium text-gray-700 mb-1">Class</label>
              <select
                className="input-field"
                value={searchParams.class}
                onChange={(e) => setSearchParams({ ...searchParams, class: e.target.value })}
              >
                <option value="1A">First AC (1A)</option>
                <option value="2A">Second AC (2A)</option>
                <option value="3A">Third AC (3A)</option>
                <option value="SL">Sleeper (SL)</option>
                <option value="GN">General (GN)</option>
              </select>
            </div>

            <div className="lg:col-span-1 flex gap-2">
              <button
                type="submit"
                className="w-full btn-primary h-[42px] flex items-center justify-center gap-2"
                disabled={loading}
              >
                {loading ? (
                  <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white"></div>
                ) : (
                  <>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                    Search
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={handleClear}
                className="w-12 h-[42px] flex items-center justify-center bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-lg transition-colors border border-gray-200 flex-shrink-0"
                title="Refresh/Clear Search"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
              </button>
            </div>
          </form>
          {error && <p className="mt-4 text-sm text-red-600">{error}</p>}
        </div>
      </div>

      {/* Search Results */}
      {hasSearched && !loading && (
        <div className="space-y-6">
          <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            Search Results
            <span className="bg-gray-100 text-gray-600 text-sm font-medium px-2.5 py-0.5 rounded-full">{trains.length} found</span>
          </h2>

          {trains.length === 0 ? (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
              <div className="w-16 h-16 bg-orange-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-brand-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-1">No trains available</h3>
              <p className="text-gray-500">We couldn't find any trains matching your search criteria. Try different dates or routes.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
              {trains.map((train) => (
                <TrainCard
                  key={train.train_id}
                  train={train}
                  searchParams={searchParams}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Search;
