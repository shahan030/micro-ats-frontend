import {
  Box, Typography, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Paper, Chip, Avatar, Stack, Select, MenuItem,
  CircularProgress, IconButton, Tooltip,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import { useEffect, useState } from 'react';
import { getCandiend, updateScheduleStatus, deleteSchedule } from '../../services/allApi';
import './StatusInterview.css';

const STATUS_OPTIONS = ['Scheduled', 'Completed', 'Not Completed', 'Cancelled'];

const STATUS_COLOR = {
  Scheduled: 'primary',
  Completed: 'success',
  Cancelled: 'error',
  'Not Completed': 'warning',
};

function getInitials(name = '') {
  return name.split(' ').map((n) => n[0]).join('').toUpperCase();
}

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric', month: 'short', day: 'numeric',
  });
}

function formatTime(dateStr) {
  return new Date(dateStr).toLocaleTimeString('en-US', {
    hour: '2-digit', minute: '2-digit',
  });
}

export default function StatusInterview() {
  const [schedules, setSchedules] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSchedules();
  }, []);

  const fetchSchedules = async () => {
    setLoading(true);
    const res = await getCandiend();
    const data = res?.data?.data || res?.response?.data?.data || [];
    setSchedules(data);
    setLoading(false);
  };

  const handleStatusChange = async (id, newStatus) => {
    setSchedules((prev) =>
      prev.map((s) => (s._id === id ? { ...s, status: newStatus } : s))
    );
    await updateScheduleStatus(id, newStatus);
  };

  const handleDelete = async (id) => {
    await deleteSchedule(id);
    setSchedules((prev) => prev.filter((s) => s._id !== id));
  };

  return (
    <Box className="status-container">
      <Typography variant="h5" fontWeight={700} mb={3}>Interview Status</Typography>

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 6 }}>
          <CircularProgress />
        </Box>
      ) : schedules.length === 0 ? (
        <Typography color="text.secondary">No interviews scheduled yet.</Typography>
      ) : (
        <TableContainer component={Paper} elevation={2} className="status-table">
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: '#1e1e2f' }}>
                {['#', 'Candidate', 'Position', 'Interviewer', 'Date', 'Time', 'Status', ''].map((h) => (
                  <TableCell key={h} sx={{ color: '#fff', fontWeight: 600 }}>{h}</TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {schedules.map((row, idx) => (
                <TableRow key={row._id} hover>
                  <TableCell>{idx + 1}</TableCell>
                  <TableCell>
                    <Stack direction="row" alignItems="center" spacing={1}>
                      <Avatar sx={{ width: 32, height: 32, fontSize: 13, bgcolor: '#1976d2' }}>
                        {getInitials(row.candidateName)}
                      </Avatar>
                      <Box>
                        <Typography variant="body2" fontWeight={600}>{row.candidateName}</Typography>
                        <Typography variant="caption" color="text.secondary">{row.candidateEmail}</Typography>
                      </Box>
                    </Stack>
                  </TableCell>
                  <TableCell>{row.position}</TableCell>
                  <TableCell>{row.interviewerName}</TableCell>
                  <TableCell>{formatDate(row.start)}</TableCell>
                  <TableCell>{formatTime(row.start)} – {formatTime(row.end)}</TableCell>
                  <TableCell>
                    <Select
                      value={row.status}
                      size="small"
                      onChange={(e) => handleStatusChange(row._id, e.target.value)}
                      renderValue={(val) => (
                        <Chip label={val} color={STATUS_COLOR[val]} size="small" />
                      )}
                      sx={{ minWidth: 160, '& .MuiOutlinedInput-notchedOutline': { border: 'none' } }}
                    >
                      {STATUS_OPTIONS.map((opt) => (
                        <MenuItem key={opt} value={opt}>
                          <Chip label={opt} color={STATUS_COLOR[opt]} size="small" />
                        </MenuItem>
                      ))}
                    </Select>
                  </TableCell>
                  <TableCell>
                    {row.status === 'Cancelled' && (
                      <Tooltip title="Delete record">
                        <IconButton
                          size="small"
                          color="error"
                          onClick={() => handleDelete(row._id)}
                        >
                          <DeleteIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Box>
  );
}
