import React, { useState } from 'react';
import { Tabs, Tab, Box, Paper, TextField, Button, Typography, MenuItem, Alert } from '@mui/material';
import { useFlash } from '../context/FlashContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useNavigate } from 'react-router-dom';

export default function Landing(){
  const { login, register } = useAuth();
  const flash = useFlash();
  const [tab, setTab] = useState(0);
  const [loginForm, setLoginForm] = useState({ email:'', password:'' });
  const [regForm, setRegForm] = useState({ name:'', email:'', password:'', role:'staff' });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault(); setError(null); setLoading(true);
    try { 
      const u = await login(loginForm.email, loginForm.password); 
      flash?.success(`Welcome, ${u.name}!`, { position:'top', duration:3500 });
      navigate('/app'); 
    } catch(err){ 
      const msg = err.response?.data?.message || 'Login failed';
      setError(msg); 
      flash?.error(msg, { position:'top' }); 
    } finally { setLoading(false); }
  };

  const handleRegister = async (e) => {
    e.preventDefault(); setError(null); setLoading(true);
    try { 
      const u = await register(regForm); 
      flash?.success(`Welcome, ${u.name}!`, { position:'top', duration:3500 });
      navigate('/app'); 
    } catch(err){ 
      const msg = err.response?.data?.message || 'Registration failed';
      setError(msg); 
      flash?.error(msg, { position:'top' }); 
    } finally { setLoading(false); }
  };

  return (
    <Box sx={{ minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center', p:2 }}>
      <Paper elevation={6} sx={{ width: 420, p:3 }}>
        <Typography variant="h5" textAlign="center" gutterBottom>Telecom Inventory</Typography>
        <Tabs value={tab} onChange={(e,v)=> setTab(v)} centered>
          <Tab label="Login" />
          <Tab label="Sign Up" />
        </Tabs>
        {error && <Alert severity="error" sx={{ mt:2 }}>{error}</Alert>}
        {tab === 0 && (
          <Box component="form" onSubmit={handleLogin} sx={{ mt:2, display:'flex', flexDirection:'column', gap:2 }}>
            <TextField label="Email" type="email" value={loginForm.email} onChange={e=> setLoginForm({...loginForm, email:e.target.value})} required />
            <TextField label="Password" type="password" value={loginForm.password} onChange={e=> setLoginForm({...loginForm, password:e.target.value})} required />
            <Button type="submit" variant="contained" disabled={loading}>{loading ? 'Please wait...' : 'Login'}</Button>
          </Box>
        )}
        {tab === 1 && (
          <Box component="form" onSubmit={handleRegister} sx={{ mt:2, display:'flex', flexDirection:'column', gap:2 }}>
            <TextField label="Name" value={regForm.name} onChange={e=> setRegForm({...regForm, name:e.target.value})} required />
            <TextField label="Email" type="email" value={regForm.email} onChange={e=> setRegForm({...regForm, email:e.target.value})} required />
            <TextField label="Password" type="password" value={regForm.password} onChange={e=> setRegForm({...regForm, password:e.target.value})} required />
            <TextField label="Role" select value={regForm.role} onChange={e=> setRegForm({...regForm, role:e.target.value})} helperText="Select role (admin should be controlled)">
              <MenuItem value="staff">Staff</MenuItem>
              <MenuItem value="manager">Manager</MenuItem>
              <MenuItem value="admin">Admin</MenuItem>
            </TextField>
            <Button type="submit" variant="contained" disabled={loading}>{loading ? 'Please wait...' : 'Create Account'}</Button>
          </Box>
        )}
      </Paper>
    </Box>
  );
}
