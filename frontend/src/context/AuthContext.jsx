import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import api from '../utils/api.js';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(()=>{
    const token = localStorage.getItem('token');
    if(token){
      api.get('/auth/me')
        .then(res=> setUser(res.data))
        .catch(()=> localStorage.removeItem('token'))
        .finally(()=> setLoading(false));
    } else setLoading(false);
  },[]);

  const login = async (email, password) => {
    const { data } = await api.post('/auth/login', { email, password });
    localStorage.setItem('token', data.token);
    setUser(data);
    return data;
  };

  const register = async ({ name, email, password, role }) => {
    const { data } = await api.post('/auth/register', { name, email, password, role });
    localStorage.setItem('token', data.token);
    setUser(data);
    return data;
  };

  const logout = useCallback(()=>{
    localStorage.removeItem('token');
    setUser(null);
  },[]);

  return (
  <AuthContext.Provider value={{ user, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
