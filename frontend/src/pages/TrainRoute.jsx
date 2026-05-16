import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from '../api/axios';

const TrainRoute = () => {
  const { id } = useParams();
  const [route, setRoute] = useState([]);
  const [trainDetails, setTrainDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchRoute = async () => {
      try {
        const response = await axios.get(`/trains/${id}/route`);
        setRoute(response.data.route);
        if (response.data.length > 0) {
          // Assume the backend returns train_name, train_number in each route row
          // or we fetch train details separately. Let's extract from first row if available
          setTrainDetails({
            train_number: response.data[0].train_number,
            train_name: response.data[0].train_name,
          });
        }
      } catch (err) {
        setError(err.response?.data?.error || 'Failed to fetch route');
      } finally {
        setLoading(false);
      }
    };
    fetchRoute();
  }, [id]);

  if (loading) {
    return <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-brand-orange"></div></div>;
  }

  if (error) {
    return (
      <div className="text-center py-20">
        <p className="text-red-500 mb-4">{error}</p>
        <Link to="/search" className="btn-outline">Back to Search</Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{trainDetails?.train_name || 'Train'} Route</h1>
          <p className="text-gray-500">Train No: <span className="font-semibold text-brand-orange">{trainDetails?.train_number || id}</span></p>
        </div>
        <Link to="/search" className="btn-outline text-sm">
          Back to Search
        </Link>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-gray-600">
            <thead className="text-xs text-gray-700 uppercase bg-gray-50 border-b border-gray-200">
              <tr>
                <th scope="col" className="px-6 py-4">#</th>
                <th scope="col" className="px-6 py-4">Station</th>
                <th scope="col" className="px-6 py-4">Arrives</th>
                <th scope="col" className="px-6 py-4">Departs</th>
                <th scope="col" className="px-6 py-4">Distance</th>
              </tr>
            </thead>
            <tbody>
              {route.map((stop, index) => (
                <tr key={stop.route_id || index} className="border-b last:border-0 hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium">{stop.stop_number}</td>
                  <td className="px-6 py-4">
                    <div className="font-semibold text-gray-900">{stop.station_code}</div>
                    <div className="text-xs text-gray-500">{stop.city}</div>
                  </td>
                  <td className="px-6 py-4">{stop.arrival_time ? stop.arrival_time.substring(0, 5) : 'Source'}</td>
                  <td className="px-6 py-4">{stop.departure_time ? stop.departure_time.substring(0, 5) : 'Dest'}</td>
                  <td className="px-6 py-4">{stop.distance_from_src} km</td>
                </tr>
              ))}
              {route.length === 0 && (
                <tr>
                  <td colSpan="5" className="px-6 py-8 text-center text-gray-500">No route data available</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default TrainRoute;
