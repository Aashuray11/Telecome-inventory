import React from 'react';
import { Paper, Typography, Stack, Chip, Button, Divider } from '@mui/material';
import { useAuth } from '../context/AuthContext.jsx';

export default function Profile(){
  const { user, logout } = useAuth();
  if(!user) return null;
  return (
    <Paper sx={{ p:3, maxWidth:600 }}>
      <Typography variant="h5" gutterBottom>Profile</Typography>
      <Stack spacing={1} sx={{ mb:2 }}>
        <Typography><strong>Name:</strong> {user.name}</Typography>
        <Typography><strong>Email:</strong> {user.email}</Typography>
        <Typography><strong>Role:</strong> <Chip size="small" label={user.role} color={user.role==='admin'?'error': user.role==='manager'?'warning':'default'} /></Typography>
        <Typography variant="caption" color="text.secondary">User ID: {user._id}</Typography>
      </Stack>
      <Divider sx={{ my:2 }} />
      <Stack direction="row" spacing={2}>
        <Button variant="outlined" onClick={()=> window.history.back()}>Back</Button>
        <Button color="error" variant="contained" onClick={logout}>Logout</Button>
      </Stack>
    </Paper>
  );
}
