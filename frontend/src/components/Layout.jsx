import Navbar from './Navbar';
import { Outlet } from 'react-router-dom';

const Layout = () => {//Layout component is a wrapper component that will wrap all the routes , this just means that it will render the navbar and footer for all the routes in the application
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />    {/* Outlet is a component from react-router-dom that will render the child component that matches the current route */}
      </main>
      <footer className="bg-white border-t border-gray-200 py-6 mt-auto">
        <div className="max-w-7xl mx-auto px-4 text-center text-sm text-gray-500">
          &copy; {new Date().getFullYear()} RailOps. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default Layout;
