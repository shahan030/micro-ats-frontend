import {
  Box, Grid, Card, Menu, MenuItem, CardContent, Typography,
  Avatar, Button, Dialog, DialogTitle, DialogContent,
  DialogActions, IconButton,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import PeopleIcon from '@mui/icons-material/People';
import WorkIcon from '@mui/icons-material/Work';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import HourglassEmptyIcon from '@mui/icons-material/HourglassEmpty';
import AddIcon from '@mui/icons-material/Add';
import CloseIcon from '@mui/icons-material/Close';
import './Dashbord.css';
import { useState, useEffect } from 'react';
import { Calendar, dateFnsLocalizer } from 'react-big-calendar';
import parse from 'date-fns/parse';
import startOfWeek from 'date-fns/startOfWeek';
import getDay from 'date-fns/getDay';
import format from 'date-fns/format';
import enUS from 'date-fns/locale/en-US';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import { Link } from 'react-router-dom';
import { getCandiend } from '../../services/allApi';

const locales = { 'en-US': enUS };
const localizer = dateFnsLocalizer({ format, parse, startOfWeek, getDay, locales });

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialogContent-root': { padding: theme.spacing(2) },
  '& .MuiDialogActions-root': { padding: theme.spacing(1) },
}));

const STATUS_COLORS = {
  Scheduled: '#1976d2',
  Completed: '#388e3c',
  Cancelled: '#d32f2f',
  'Not Completed': '#f57c00',
};

export default function Dashboard() {
  const [schedules, setSchedules] = useState([]);
  const [events, setEvents] = useState([]);
  const [calDate, setCalDate] = useState(new Date());
  const [calView, setCalView] = useState('month');
  const [anchorEl, setAnchorEl] = useState(null);
  const [selected, setSelected] = useState(null);

  const handleMenuOpen = (e) => setAnchorEl(e.currentTarget);
  const handleMenuClose = () => setAnchorEl(null);

  useEffect(() => {
    getCandiend().then((res) => {
      const data = res?.data?.data || res?.response?.data?.data || [];
      setSchedules(data);
      const mapped = data.map((s) => ({
        title: `${s.candidateName} — ${s.position}`,
        start: new Date(s.start),
        end: new Date(s.end),
        resource: s,
      }));
      setEvents(mapped);
    });
  }, []);

  const count = (status) => schedules.filter((s) => s.status === status).length;

  const stats = [
    { label: 'Total Candidates', value: schedules.length, icon: <PeopleIcon />, color: '#1976d2' },
    { label: 'Scheduled', value: count('Scheduled'), icon: <CheckCircleIcon />, color: '#7b1fa2' },
    { label: 'Not Completed', value: count('Not Completed'), icon: <HourglassEmptyIcon />, color: '#f57c00' },
    { label: 'Completed', value: count('Completed'), icon: <WorkIcon />, color: '#388e3c' },
  ];

  const eventStyleGetter = (event) => {
    const color = STATUS_COLORS[event.resource?.status] || '#1976d2';
    return {
      style: {
        backgroundColor: color,
        borderRadius: '6px',
        color: '#fff',
        border: 'none',
        fontSize: '0.78rem',
        padding: '2px 6px',
      },
    };
  };

  return (
    <Box className="dashboard-container">
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h5" fontWeight={700}>Dashboard</Typography>
        <Button variant="contained" color="secondary" onClick={handleMenuOpen}>
          <AddIcon /> Add New
        </Button>
        <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose}>
          <Link to={'/forms'} style={{ textDecoration: 'none', color: 'black' }}>
            <MenuItem onClick={handleMenuClose}>Add Candidate</MenuItem>
          </Link>
          <MenuItem onClick={handleMenuClose}>Add Position</MenuItem>
        </Menu>
      </Box>

      {/* Event detail dialog */}
      {selected && (
        <BootstrapDialog open={Boolean(selected)} onClose={() => setSelected(null)} fullWidth maxWidth="sm">
          <DialogTitle sx={{ m: 0, p: 2 }}>
            Interview Details
            <IconButton
              onClick={() => setSelected(null)}
              sx={{ position: 'absolute', right: 8, top: 8, color: 'grey.500' }}
            >
              <CloseIcon />
            </IconButton>
          </DialogTitle>
          <DialogContent dividers>
            <Typography><strong>Candidate:</strong> {selected.candidateName}</Typography>
            <Typography><strong>Email:</strong> {selected.candidateEmail}</Typography>
            <Typography><strong>Position:</strong> {selected.position}</Typography>
            <Typography><strong>Interviewer:</strong> {selected.interviewerName}</Typography>
            <Typography>
              <strong>Date:</strong>{' '}
              {new Date(selected.start).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}
            </Typography>
            <Typography>
              <strong>Time:</strong>{' '}
              {new Date(selected.start).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })}
              {' – '}
              {new Date(selected.end).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })}
            </Typography>
            <Typography>
              <strong>Timezone:</strong> {Intl.DateTimeFormat().resolvedOptions().timeZone}
            </Typography>
            <Typography>
              <strong>Status:</strong>{' '}
              <span style={{ color: STATUS_COLORS[selected.status] || '#1976d2', fontWeight: 600 }}>
                {selected.status}
              </span>
            </Typography>
            {selected.description && (
              <Typography><strong>Description:</strong> {selected.description}</Typography>
            )}
          </DialogContent>
          <DialogActions>
            <Button variant="contained" onClick={() => setSelected(null)}>Close</Button>
          </DialogActions>
        </BootstrapDialog>
      )}

      {/* Stats */}
      <Grid container spacing={3} mb={4}>
        {stats.map((stat) => (
          <Grid item xs={12} sm={6} md={3} key={stat.label}>
            <Card className="stat-card" elevation={2}>
              <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Avatar sx={{ bgcolor: stat.color, width: 52, height: 52 }}>{stat.icon}</Avatar>
                <Box>
                  <Typography variant="h5" fontWeight={700}>{stat.value}</Typography>
                  <Typography variant="body2" color="text.secondary">{stat.label}</Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Legend */}
      <Box sx={{ display: 'flex', gap: 2, mb: 2, flexWrap: 'wrap' }}>
        {Object.entries(STATUS_COLORS).map(([status, color]) => (
          <Box key={status} sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: color }} />
            <Typography variant="caption">{status}</Typography>
          </Box>
        ))}
      </Box>

      {/* Calendar */}
      <Box sx={{ mt: 1 }}>
        <Typography variant="h6" fontWeight={600} mb={2}>Interview Calendar</Typography>
        <Calendar
          localizer={localizer}
          events={events}
          startAccessor="start"
          endAccessor="end"
          date={calDate}
          view={calView}
          onNavigate={(date) => setCalDate(date)}
          onView={(view) => setCalView(view)}
          views={['month', 'week', 'day', 'agenda']}
          eventPropGetter={eventStyleGetter}
          onSelectEvent={(event) => setSelected(event.resource)}
          style={{ height: 500 }}
        />
      </Box>
    </Box>
  );
}
