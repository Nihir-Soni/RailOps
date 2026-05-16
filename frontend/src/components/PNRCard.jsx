const PNRCard = ({ booking }) => {
  const getStatusBadge = (status) => {
    switch (status) {
      case 'CNF': return <span className="badge badge-success px-3 py-1 text-sm font-bold">CONFIRMED</span>;
      case 'WL': return <span className="badge badge-warning px-3 py-1 text-sm font-bold">WAITLISTED</span>;
      case 'RAC': return <span className="badge badge-info px-3 py-1 text-sm font-bold">RAC</span>;
      case 'CANCELLED': return <span className="badge badge-error px-3 py-1 text-sm font-bold">CANCELLED</span>;
      default: return <span className="badge bg-gray-100 text-gray-800 px-3 py-1 text-sm font-bold">{status}</span>;
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'short', year: 'numeric', month: 'short', day: 'numeric'
    });
  };

  return (
    <div className="bg-white rounded-2xl shadow-md border border-gray-200 overflow-hidden">
      {/* Header */}
      <div className="bg-gray-50 px-6 py-4 border-b border-gray-200 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-4">
          <div className="bg-white px-4 py-2 rounded-lg border border-gray-200 shadow-sm">
            <span className="text-xs text-gray-500 uppercase font-semibold block">PNR Number</span>
            <span className="text-lg font-mono font-bold tracking-wider text-brand-blue">{booking.pnr_number}</span>
          </div>
          <div>{getStatusBadge(booking.status)}</div>
        </div>
        <div className="text-right">
          <span className="text-xs text-gray-500 uppercase font-semibold block">Journey Date</span>
          <span className="text-base font-semibold text-gray-900">{formatDate(booking.journey_date)}</span>
        </div>
      </div>

      {/* Train Details */}
      <div className="p-6 border-b border-gray-100">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-orange-100 p-2 rounded text-brand-orange">
             <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C8 2 4 2.5 4 6v9.5c0 1.5.5 2.5 1.5 3.5L4 21v1h4v-1l1.5-1.5h5L16 21v1h4v-1l-1.5-2c1-1 1.5-2 1.5-3.5V6c0-3.5-4-4-8-4zM7.5 17c-.83 0-1.5-.67-1.5-1.5S6.67 14 7.5 14s1.5.67 1.5 1.5S8.33 17 7.5 17zm9 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm-8-7V6h7v4h-7z" /></svg>
          </div>
          <h3 className="text-lg font-bold text-gray-900">{booking.train_name} ({booking.train_number})</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center relative">
          <div className="text-center md:text-left">
            <p className="text-2xl font-bold text-gray-900">{booking.src_station_code}</p>
            <p className="text-sm text-gray-500 truncate">{booking.src_city}</p>
          </div>
          
          <div className="flex flex-col items-center justify-center">
             <div className="w-full flex items-center">
               <div className="h-px bg-gray-300 flex-1"></div>
               <div className="px-2 text-xs font-semibold text-gray-400 uppercase tracking-widest">TO</div>
               <div className="h-px bg-gray-300 flex-1"></div>
             </div>
          </div>
          
          <div className="text-center md:text-right">
            <p className="text-2xl font-bold text-gray-900">{booking.dst_station_code}</p>
            <p className="text-sm text-gray-500 truncate">{booking.dst_city}</p>
          </div>
        </div>
      </div>

      {/* Passengers */}
      <div className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-gray-500">
            <thead className="text-xs text-gray-700 uppercase bg-gray-50 border-b border-gray-200">
              <tr>
                <th scope="col" className="px-6 py-3">Passenger Name</th>
                <th scope="col" className="px-6 py-3">Age</th>
                <th scope="col" className="px-6 py-3">Gender</th>
                <th scope="col" className="px-6 py-3">Status</th>
                <th scope="col" className="px-6 py-3">Coach/Seat</th>
              </tr>
            </thead>
            <tbody>
              {booking.passengers && booking.passengers.map((p, idx) => (
                <tr key={p.passenger_id || idx} className="bg-white border-b hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">{p.name}</td>
                  <td className="px-6 py-4">{p.age}</td>
                  <td className="px-6 py-4">{p.gender}</td>
                  <td className="px-6 py-4">
                    <span className={`font-semibold ${p.status === 'CNF' ? 'text-green-600' : p.status === 'CANCELLED' ? 'text-red-500' : 'text-orange-500'}`}>
                      {p.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-mono font-medium">
                    {p.status === 'CNF' && p.coach_number && p.seat_number 
                      ? `${p.coach_number} / ${p.seat_number}` 
                      : (p.status === 'WL' ? `WL ${p.waitlist_number || '-'}` : '-')}
                  </td>
                </tr>
              ))}
              {(!booking.passengers || booking.passengers.length === 0) && (
                <tr className="bg-white border-b">
                  <td colSpan="5" className="px-6 py-4 text-center">No passenger details found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      
      {/* Footer */}
      <div className="bg-gray-50 px-6 py-4 border-t border-gray-200 flex justify-between items-center">
        <span className="text-sm text-gray-500 font-medium">Total Fare</span>
        <span className="text-xl font-bold text-gray-900">₹{booking.total_fare}</span>
      </div>
    </div>
  );
};

export default PNRCard;
