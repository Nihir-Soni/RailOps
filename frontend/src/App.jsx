import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import Home from './pages/Home';
import Search from './pages/Search';
import AllTrains from './pages/AllTrains';
import TrainRoute from './pages/TrainRoute';
import PNRStatus from './pages/PNRStatus';
import Login from './pages/Login';
import Register from './pages/Register';
import Booking from './pages/Booking';
import MyBookings from './pages/MyBookings';
import Trains from './pages/admin/Trains';
import Dashboard from './pages/admin/Dashboard';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Layout />}>
            {/* Public Routes */}
            <Route index element={<Home />} />
            <Route path="search" element={<Search />} />
            <Route path="all-trains" element={<AllTrains />} />
            <Route path="trains/:id/route" element={<TrainRoute />} />
            <Route path="pnr" element={<PNRStatus />} />
            <Route path="login" element={<Login />} />
            <Route path="register" element={<Register />} />

            {/* Passenger Protected Routes */}
            <Route element={<ProtectedRoute allowedRoles={['passenger']} />}>
              <Route path="book" element={<Booking />} />
              <Route path="my-bookings" element={<MyBookings />} />
            </Route>

            {/* Admin Protected Routes */}
            <Route path="admin" element={<ProtectedRoute allowedRoles={['admin']} />}>
              <Route index element={<Dashboard />} />
              <Route path="trains" element={<Trains />} />
            </Route>
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
