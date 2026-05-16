import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from '../api/axios';

const AllTrains = () => {
  const [trains, setTrains] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchTrains = async () => {
      try {
        const response = await axios.get('/trains/all');
        setTrains(response.data.trains);
      } catch (err) {
        setError('Failed to fetch trains');
      } finally {
        setLoading(false);
      }
    };

    fetchTrains();
  }, []);

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-fade-in">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="bg-gradient-to-r from-brand-blue to-blue-800 px-6 py-8">
          <h1 className="text-3xl font-bold text-white mb-2">All Trains</h1>
          <p className="text-blue-100">View all available trains and their details.</p>
        </div>

        <div className="p-6">
          {loading ? (
            <div className="flex justify-center p-12">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-brand-orange"></div>
            </div>
          ) : error ? (
            <div className="bg-red-50 text-red-600 p-4 rounded-xl border border-red-100">
              {error}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left text-gray-500">
                <thead className="text-xs text-gray-700 uppercase bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th scope="col" className="px-6 py-4">Train Number</th>
                    <th scope="col" className="px-6 py-4">Train Name</th>
                    <th scope="col" className="px-6 py-4">Type</th>
                    <th scope="col" className="px-6 py-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {trains.map((train) => (
                    <tr key={train.train_id} className="border-b hover:bg-gray-50">
                      <td className="px-6 py-4 font-mono font-bold text-gray-900">
                        {train.train_number}
                      </td>
                      <td className="px-6 py-4 font-medium text-gray-900">
                        {train.train_name}
                      </td>
                      <td className="px-6 py-4">
                        <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-100 text-brand-blue">
                          {train.train_type}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <Link
                          to={`/trains/${train.train_id}/route`}
                          className="text-brand-orange hover:text-orange-700 font-medium text-sm hover:underline"
                        >
                          View Route &rarr;
                        </Link>
                      </td>
                    </tr>
                  ))}
                  {trains.length === 0 && (
                    <tr>
                      <td colSpan="4" className="px-6 py-8 text-center text-gray-500">
                        No trains available at the moment.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AllTrains;
