import React from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { AppBar, Toolbar, Typography, Drawer, List, ListItemButton, ListItemText, IconButton, Box, Divider, Tooltip, Avatar, Menu, MenuItem, Chip } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import LogoutIcon from '@mui/icons-material/Logout';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import Inventory2Icon from '@mui/icons-material/Inventory2';
import AssessmentIcon from '@mui/icons-material/Assessment';
import PeopleIcon from '@mui/icons-material/People';
import GroupIcon from '@mui/icons-material/Group';
import WarningIcon from '@mui/icons-material/Warning';
import DashboardIcon from '@mui/icons-material/Dashboard';
import { useAuth } from '../context/AuthContext.jsx';
import { useFlash } from '../context/FlashContext.jsx';

const drawerWidth = 230;

const navItems = (role) => {
  const base = [
    { label: 'Dashboard', to: '/app', icon: <DashboardIcon /> },
    { label: 'Inventory', to: '/app/inventory', icon: <Inventory2Icon /> },
    { label: 'Suppliers', to: '/app/suppliers', icon: <PeopleIcon /> },
  ];
  if (role !== 'staff') base.push({ label: 'Reports', to: '/app/reports', icon: <AssessmentIcon /> });
  base.push({ label: 'Alerts', to: '/app/alerts', icon: <WarningIcon /> });
  if (role === 'admin') base.push({ label: 'Users', to: '/app/users', icon: <GroupIcon /> });
  return base;
};

export default function Layout({ toggleTheme, themeMode }) {
  const safeToggle = toggleTheme || (()=>{});
  const mode = themeMode || 'light';
  const { user, logout } = useAuth();
  const flash = useFlash();
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [anchorEl, setAnchorEl] = React.useState(null);
  const menuOpen = Boolean(anchorEl);
  const handleMenuOpen = (e) => setAnchorEl(e.currentTarget);
  const handleMenuClose = () => setAnchorEl(null);
  const location = useLocation();
  const navigate = useNavigate();

  const drawer = (
    <div>
      <Toolbar><Typography variant="h6">Telecom IMS</Typography></Toolbar>
      <Divider />
      <List>
        {navItems(user?.role).map(item => (
          <ListItemButton key={item.to} component={Link} to={item.to} selected={location.pathname === item.to} onClick={()=> setMobileOpen(false)}>
            {item.icon}
            <ListItemText sx={{ ml: 1 }} primary={item.label} />
          </ListItemButton>
        ))}
      </List>
    </div>
  );

  return (
    <Box sx={{ display: 'flex' }}>
      <AppBar position="fixed" sx={{ zIndex: (t)=> t.zIndex.drawer + 1 }}>
        <Toolbar>
          <IconButton color="inherit" edge="start" onClick={()=> setMobileOpen(!mobileOpen)} sx={{ mr:2, display: { sm: 'none' } }}>
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>Telecom Inventory</Typography>
          <Tooltip title="Toggle light/dark">
            <IconButton color="inherit" onClick={safeToggle}>
              {mode === 'light' ? <DarkModeIcon /> : <LightModeIcon />}
            </IconButton>
          </Tooltip>
          {user && (
            <>
              <Tooltip title={user.name}>
                <IconButton color="inherit" onClick={handleMenuOpen} size="small">
                  <Avatar sx={{ width:32, height:32 }}>{user.name?.charAt(0).toUpperCase()}</Avatar>
                </IconButton>
              </Tooltip>
              <Menu anchorEl={anchorEl} open={menuOpen} onClose={handleMenuClose} PaperProps={{ sx:{ mt:1.5, minWidth: 240 } }} onClick={handleMenuClose}>
                <Box sx={{ px:2, py:1 }}>
                  <Typography variant="subtitle2" noWrap>{user.name}</Typography>
                  <Typography variant="caption" color="text.secondary" noWrap>{user.email}</Typography>
                  <Chip size="small" label={user.role} sx={{ mt:1 }} color={user.role==='admin'?'error': user.role==='manager'?'warning':'default'} />
                </Box>
                <Divider sx={{ my:1 }} />
                <MenuItem onClick={()=> navigate('/app/profile')}><AccountCircleIcon fontSize="small" style={{ marginRight:8 }} /> Profile</MenuItem>
                <MenuItem onClick={()=> { const name = user?.name; logout(); flash?.info(`Logged out ${name ? name : ''}`.trim(), { position:'top' }); navigate('/'); }}><LogoutIcon fontSize="small" style={{ marginRight:8 }} /> Logout</MenuItem>
              </Menu>
            </>
          )}
        </Toolbar>
      </AppBar>

      <Drawer variant="permanent" sx={{ width: drawerWidth, flexShrink: 0, [`& .MuiDrawer-paper`]: { width: drawerWidth, boxSizing: 'border-box', display: { xs: 'none', sm: 'block' } } }} open>
        {drawer}
      </Drawer>
      <Drawer variant="temporary" open={mobileOpen} onClose={()=> setMobileOpen(false)} ModalProps={{ keepMounted: true }} sx={{ display: { xs: 'block', sm: 'none' }, [`& .MuiDrawer-paper`]: { width: drawerWidth } }}>
        {drawer}
      </Drawer>
      <Box component="main" sx={{ flexGrow: 1, p: 3, mt: 8 }}>
        <Outlet />
      </Box>
    </Box>
  );
}
