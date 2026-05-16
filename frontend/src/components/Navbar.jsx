import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
  };

  const isActive = (path) => {//
    return location.pathname === path ? 'text-brand-orange border-b-2 border-brand-orange font-semibold' : 'text-gray-600 hover:text-brand-orange font-medium';
  };

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center gap-2">
              <svg className="w-8 h-8 text-brand-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
              <span className="font-bold text-xl tracking-tight text-gray-900">Rail<span className="text-brand-orange">Ops</span></span>
            </Link>
            <div className="hidden sm:ml-8 sm:flex sm:space-x-8">
              <Link to="/search" className={`inline-flex items-center px-1 pt-1 ${isActive('/search')}`}>
                Search Trains
              </Link>
              <Link to="/all-trains" className={`inline-flex items-center px-1 pt-1 ${isActive('/all-trains')}`}>
                All Trains
              </Link>
              <Link to="/pnr" className={`inline-flex items-center px-1 pt-1 ${isActive('/pnr')}`}>
                PNR Status
              </Link>
              {user && user.role === 'passenger' && (
                <Link to="/my-bookings" className={`inline-flex items-center px-1 pt-1 ${isActive('/my-bookings')}`}>
                  My Bookings
                </Link>
              )}
              {user && user.role === 'admin' && (
                <>
                  <Link to="/admin" className={`inline-flex items-center px-1 pt-1 ${isActive('/admin')}`}>
                    Dashboard
                  </Link>
                  <Link to="/admin/trains" className={`inline-flex items-center px-1 pt-1 ${isActive('/admin/trains')}`}>
                    Manage Trains
                  </Link>
                </>
              )}
            </div>
          </div>
          <div className="flex items-center">
            {user ? (
              <div className="flex items-center space-x-4">
                <span className="text-sm text-gray-500">Hi, <span className="font-medium text-gray-900">{user.full_name || user.name}</span></span>
                <button onClick={handleLogout} className="btn-outline text-sm">
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex space-x-4">
                <Link to="/login" className="text-gray-600 hover:text-brand-orange font-medium px-3 py-2">
                  Log in
                </Link>
                <Link to="/register" className="btn-primary text-sm">
                  Sign up
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
