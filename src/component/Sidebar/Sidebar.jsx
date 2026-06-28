import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Divider,
  Typography,
  Box,
  IconButton,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import DashboardIcon from '@mui/icons-material/Dashboard';
import AssignmentIndIcon from '@mui/icons-material/AssignmentInd';
import PersonAddAlt1Icon from '@mui/icons-material/PersonAddAlt1';
import './Sidebar.css';

const DRAWER_WIDTH = 240;

const navItems = [
  { label: 'Dashboard', path: '/', icon: <DashboardIcon /> },
  { label: 'Add Candidate', path: '/forms', icon: <PersonAddAlt1Icon/>},
  { label: 'Status Interview', path: '/status-interview', icon: <AssignmentIndIcon /> }
  
];

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [mobileOpen, setMobileOpen] = useState(false);

  const drawerContent = (
    <>
      <Toolbar>
        <Box className="sidebar-logo">
          <Typography variant="h6" fontWeight={700} color="#90caf9">
           Micro ATS Portal
          </Typography>
        </Box>
      </Toolbar>

      <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)' }} />

      <List>
        {navItems.map((item) => {
          const active = location.pathname === item.path;
          return (
            <ListItem key={item.label} disablePadding>
              <ListItemButton
                onClick={() => {
                  navigate(item.path);
                  if (isMobile) setMobileOpen(false);
                }}
                className={`sidebar-item${active ? ' active' : ''}`}
              >
                <ListItemIcon sx={{ color: active ? '#90caf9' : 'rgba(255,255,255,0.6)' }}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText
                  primary={item.label}
                  sx={{ color: active ? '#90caf9' : 'rgba(255,255,255,0.85)' }}
                />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>
    </>
  );

  const drawerStyles = {
    '& .MuiDrawer-paper': {
      width: DRAWER_WIDTH,
      boxSizing: 'border-box',
      backgroundColor: '#0e1d5f',
      color: '#fff',
    },
  };

  return (
    <>
      {/* Mobile hamburger button */}
      {isMobile && (
        <IconButton
          onClick={() => setMobileOpen(true)}
          sx={{ position: 'fixed', top: 12, left: 12, zIndex: 1300, color: '#0e1d5f' }}
        >
          <MenuIcon />
        </IconButton>
      )}

      {/* Mobile: temporary drawer */}
      {isMobile ? (
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={() => setMobileOpen(false)}
          ModalProps={{ keepMounted: true }}
          sx={{ ...drawerStyles, width: DRAWER_WIDTH, flexShrink: 0 }}
        >
          {drawerContent}
        </Drawer>
      ) : (
        /* Desktop: permanent drawer */
        <Drawer
          variant="permanent"
          sx={{ width: DRAWER_WIDTH, flexShrink: 0, ...drawerStyles }}
        >
          {drawerContent}
        </Drawer>
      )}
    </>
  );
}
