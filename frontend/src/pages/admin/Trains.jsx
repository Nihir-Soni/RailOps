import { useState, useEffect } from 'react';
import axios from '../../api/axios';

const Trains = () => {
  const [trains, setTrains] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Modal state
  const [showModal, setShowModal] = useState(false);
  const [editingTrain, setEditingTrain] = useState(null);
  const [formData, setFormData] = useState({ train_number: '', train_name: '', train_type: 'Express' });
  const [submitLoading, setSubmitLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchTrains = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/trains/all');
      setTrains(response.data.trains);
    } catch (err) {
      console.error('Error fetching trains:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTrains();
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case 'ON_TIME': return 'bg-green-100 text-green-800';
      case 'LATE': return 'bg-yellow-100 text-yellow-800';
      case 'CANCELLED': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleOpenModal = (train = null) => {
    if (train) {
      setEditingTrain(train);
      setFormData({ train_number: train.train_number, train_name: train.train_name, train_type: train.train_type });
    } else {
      setEditingTrain(null);
      setFormData({ train_number: '', train_name: '', train_type: 'Express' });
    }
    setError('');
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitLoading(true);
    setError('');

    try {
      if (editingTrain) {
        await axios.put(`/admin/trains/${editingTrain.train_id}`, formData);
      } else {
        await axios.post('/admin/trains', formData);
      }
      setShowModal(false);
      fetchTrains();
    } catch (err) {
      setError(err.response?.data?.error || 'An error occurred');
    } finally {
      setSubmitLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Manage Trains</h1>
          <p className="text-gray-500 mt-1">View and update train schedules and status.</p>
        </div>
        <button onClick={() => handleOpenModal()} className="btn-primary flex items-center gap-2">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
          Add Train
        </button>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
        <div className="p-4 border-b border-gray-200 bg-gray-50 flex gap-4">
          <div className="relative flex-1">
            <input 
              type="text" 
              placeholder="Search trains..." 
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-orange"
            />
            <svg className="w-5 h-5 text-gray-400 absolute left-3 top-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
          </div>
          <select className="border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-brand-orange bg-white">
            <option>All Types</option>
            <option>Premium</option>
            <option>Superfast</option>
            <option>Express</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          {loading ? (
             <div className="flex justify-center py-12"><div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-brand-orange"></div></div>
          ) : (
            <table className="w-full text-sm text-left text-gray-600">
              <thead className="text-xs text-gray-700 uppercase bg-white border-b border-gray-200">
                <tr>
                  <th scope="col" className="px-6 py-4">Train No</th>
                  <th scope="col" className="px-6 py-4">Name</th>
                  <th scope="col" className="px-6 py-4">Type</th>
                  <th scope="col" className="px-6 py-4">Status</th>
                  <th scope="col" className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {trains.map((train) => (
                  <tr key={train.train_id} className="border-b last:border-0 hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-bold text-gray-900">{train.train_number}</td>
                    <td className="px-6 py-4 font-medium">{train.train_name}</td>
                    <td className="px-6 py-4">{train.train_type}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${getStatusColor(train.status || 'ON_TIME')}`}>
                        {(train.status || 'ON_TIME').replace('_', ' ')}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right space-x-3">
                      <button onClick={() => handleOpenModal(train)} className="text-brand-blue hover:text-blue-800 font-medium">Edit</button>
                      <button className="text-red-600 hover:text-red-800 font-medium">Suspend</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-auto bg-black bg-opacity-50">
          <div className="bg-white rounded-xl shadow-lg w-full max-w-md p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">{editingTrain ? 'Edit Train' : 'Add Train'}</h2>
              <button onClick={() => setShowModal(false)} className="text-gray-500 hover:text-gray-700">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && <div className="text-red-600 text-sm mb-4">{error}</div>}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Train Number</label>
                <input
                  type="text"
                  required
                  value={formData.train_number}
                  onChange={(e) => setFormData({ ...formData, train_number: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-orange"
                  placeholder="e.g. 12001"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Train Name</label>
                <input
                  type="text"
                  required
                  value={formData.train_name}
                  onChange={(e) => setFormData({ ...formData, train_name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-orange"
                  placeholder="e.g. Shatabdi Express"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Train Type</label>
                <select
                  value={formData.train_type}
                  onChange={(e) => setFormData({ ...formData, train_type: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-orange"
                >
                  <option value="Premium">Premium</option>
                  <option value="Superfast">Superfast</option>
                  <option value="Express">Express</option>
                  <option value="Passenger">Passenger</option>
                </select>
              </div>
              <div className="pt-4 flex justify-end gap-3">
                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 text-gray-600 bg-gray-100 rounded-md hover:bg-gray-200">
                  Cancel
                </button>
                <button type="submit" disabled={submitLoading} className="btn-primary">
                  {submitLoading ? 'Saving...' : 'Save Train'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Trains;
