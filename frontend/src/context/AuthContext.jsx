import { createContext, useState, useEffect, useContext } from 'react';
import axios from '../api/axios';

const AuthContext = createContext();

export const useAuth = () => { //creating this hook is just a convenience , it avoids having to import useContext and AuthContext everywhere
  return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); //user is the logged in user's data
  const [token, setToken] = useState(localStorage.getItem('token') || null); //token is the JWT token that is stored in localStorage
  const [loading, setLoading] = useState(true); //loading is a boolean that is true when the user is being fetched and false when the user is fetched

  useEffect(() => {
    if (token) {
      localStorage.setItem('token', token); //sets the token in localStorage
      fetchUser();
    } else {
      localStorage.removeItem('token'); //removes the token from localStorage
      setUser(null); //sets the user to null
      setLoading(false);
    }
  }, [token]);

  const fetchUser = async () => {
    try {
      const response = await axios.get('/auth/me');
      setUser(response.data.user);
    } catch (error) {
      console.error('Error fetching user:', error);
      setToken(null);
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    const response = await axios.post('/auth/login', { email, password });
    setToken(response.data.token);
    return response.data;
  };

  const register = async (userData) => {
    const response = await axios.post('/auth/register', userData);
    setToken(response.data.token);
    return response.data;
  };

  const logout = () => {
    setToken(null);
    localStorage.removeItem('token');
    localStorage.removeItem('railops_searchParams');
    localStorage.removeItem('railops_trains');
    localStorage.removeItem('railops_hasSearched');
    window.location.href = '/login';
  };

  const value = { //creating this value object is just a convenience , it avoids having to import user, token, loading, login, register, and logout everywhere , so that we can just use useAuth() hook to get all these values in any component 
    user,
    token,
    loading,
    login,
    register,
    logout,
  };

  return ( //AuthContext.provider is the component that will provide the value to its children , we are passing the value object to it , children is the component that is wrapped by AuthProvider , loading is a boolean that is true when the user is being fetched and false when the user is fetched , if loading is true , it will show a loading spinner , otherwise it will show the children
    <AuthContext.Provider value={value}>{/* This is a ternary operator , it is a shorthand for if-else statement , it is used to check if loading is true or false , if loading is true , it will show a loading spinner , otherwise it will show the children */}
      {!loading ? children : <div className="flex h-screen items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-brand-orange"></div></div>}
    </AuthContext.Provider>
  );
};
