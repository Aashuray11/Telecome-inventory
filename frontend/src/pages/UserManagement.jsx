import React, { useEffect, useState } from 'react';
import { Paper, Typography, Table, TableHead, TableRow, TableCell, TableBody, Select, MenuItem, IconButton, Tooltip, Chip } from '@mui/material';
import BlockIcon from '@mui/icons-material/Block';
import api from '../utils/api.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function UserManagement(){
  const { user } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const refresh = ()=> api.get('/users').then(res=> setUsers(res.data)).finally(()=> setLoading(false));
  useEffect(()=>{ refresh(); },[]);

  const updateRole = async (id, newRole) => {
    await api.patch(`/users/${id}/role`, { role: newRole });
    refresh();
  };
  const deactivate = async (id) => {
    if(window.confirm('Deactivate this user?')){ await api.patch(`/users/${id}/deactivate`); refresh(); }
  };

  return (
    <Paper sx={{ p:2 }}>
      <Typography variant="h6" gutterBottom>User Management</Typography>
      {loading ? 'Loading...' : (
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Role</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {users.map(u => (
              <TableRow key={u._id}>
                <TableCell>{u.name}</TableCell>
                <TableCell>{u.email}</TableCell>
                <TableCell>
                  {u._id === user._id ? (
                    <Chip size="small" label={u.role} />
                  ) : (
                    <Select size="small" value={u.role} onChange={e=> updateRole(u._id, e.target.value)}>
                      <MenuItem value="admin">admin</MenuItem>
                      <MenuItem value="manager">manager</MenuItem>
                      <MenuItem value="staff">staff</MenuItem>
                    </Select>
                  )}
                </TableCell>
                <TableCell>{u.disabled ? <Chip label="Disabled" color="error" size="small" /> : <Chip label="Active" color="success" size="small" />}</TableCell>
                <TableCell>
                  {u._id !== user._id && !u.disabled && (
                    <Tooltip title="Deactivate"><IconButton size="small" color="error" onClick={()=> deactivate(u._id)}><BlockIcon fontSize="inherit" /></IconButton></Tooltip>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </Paper>
  );
}
