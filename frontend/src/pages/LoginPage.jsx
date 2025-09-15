import React, { useState } from 'react';
import { Avatar, Button, TextField, Paper, Box, Typography, Alert } from '@mui/material';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function LoginPage(){
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await login(email, password);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally { setLoading(false); }
  };

  return (
    <Box sx={{ display:'flex', alignItems:'center', justifyContent:'center', height:'100vh', bgcolor:'background.default' }}>
      <Paper elevation={6} sx={{ p:4, width: 360 }}>
        <Box sx={{ display:'flex', flexDirection:'column', alignItems:'center' }}>
          <Avatar sx={{ m:1, bgcolor:'primary.main' }}><LockOutlinedIcon /></Avatar>
          <Typography variant="h6">Sign In</Typography>
          <Box component="form" onSubmit={handleSubmit} sx={{ mt:2, width:'100%' }}>
            {error && <Alert severity="error" sx={{ mb:2 }}>{error}</Alert>}
            <TextField label="Email" type="email" margin="normal" fullWidth required value={email} onChange={e=> setEmail(e.target.value)} />
            <TextField label="Password" type="password" margin="normal" fullWidth required value={password} onChange={e=> setPassword(e.target.value)} />
            <Button type="submit" fullWidth variant="contained" sx={{ mt:2 }} disabled={loading}>{loading ? 'Signing in...' : 'Login'}</Button>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
}
