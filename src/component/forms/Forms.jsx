import React, { useState } from 'react';
import { Box, Typography, TextField, Button, Stack } from '@mui/material';
import { addCandiend } from '../../services/allApi';
import { toast } from 'react-toastify';

const initialState = {
  candidateName: '',
  candidateEmail: '',
  position: '',
  interviewerName: '',
  interviewDate: '',
  startTime: '',
  endTime: '',
  description: '',
};

const Label = ({ text }) => (
  <Typography variant="body2" fontWeight={600} mb={0.5} color="text.primary">
    {text}
  </Typography>
);

const Forms = () => {
  const [form, setForm] = useState(initialState);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.candidateName?.trim()) e.candidateName = 'Name is required';
    if (!form.candidateEmail?.trim()) e.candidateEmail = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.candidateEmail)) e.candidateEmail = 'Invalid email';
    if (!form.position?.trim()) e.position = 'Position is required';
    if (!form.interviewerName?.trim()) e.interviewerName = 'Interviewer name is required';
    if (!form.interviewDate) e.interviewDate = 'Date is required';
    if (!form.startTime) e.startTime = 'Start time is required';
    if (!form.endTime) e.endTime = 'End time is required';
    else if (form.startTime && form.endTime && form.endTime <= form.startTime)
      e.endTime = 'End time must be after start time';
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const toUTC = (date, time) => new Date(`${date}T${time}:00`).toISOString();

  // Changed to async to manage the API promise chain cleanly
  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) { 
      setErrors(validationErrors); 
      return; 
    }

    const payload = {
      candidateName: form.candidateName,
      candidateEmail: form.candidateEmail,
      position: form.position,
      interviewerName: form.interviewerName.trim(),
      interviewerId: form.interviewerName.trim().toLowerCase().replace(/\s+/g, '_'),
      start: toUTC(form.interviewDate, form.startTime),
      end: toUTC(form.interviewDate, form.endTime),
      description: form.description,
      status: "Scheduled"
    };

    try {
      console.log('Sending Payload:', payload);
      const response = await addCandiend(payload);
      
      // Common pattern: adjust based on how commonApi returns data
      const status = response?.status || response?.response?.status;
      const message = response?.data?.message || response?.response?.data?.message;

      if (status === 201) {
        toast.success("Interview scheduled successfully!");
        setForm({ ...initialState });
        setErrors({});
      } else if (status === 409) {
        toast.error(`Conflict: ${message}`);
      } else {
        toast.warning(`Failed: ${message || "Unknown error occurred"}`);
      }
    } catch (error) {
      console.error("API error response:", error);
      toast.error("An error occurred while connecting to the server.");
    }
  };

  return (
    <Box sx={{ p: 4, maxWidth: 560, width: '100%' }}>
      <Typography variant="h5" fontWeight={700} mb={0.5}>Add Candidate</Typography>
      <Typography variant="body2" color="text.secondary" mb={3}>Schedule a new interview session</Typography>

      <Box component="form" onSubmit={handleSubmit} noValidate>
        <Stack spacing={2.5}>
          <Box>
            <Label text="Candidate Name" />
            <TextField
              fullWidth size="small"
              name="candidateName"
              value={form.candidateName}
              onChange={handleChange}
              error={!!errors.candidateName}
              helperText={errors.candidateName}
              placeholder="e.g. shahan"
            />
          </Box>

          <Box>
            <Label text="Candidate Email" />
            <TextField
              fullWidth size="small"
              name="candidateEmail"
              type="email"
              value={form.candidateEmail}
              onChange={handleChange}
              error={!!errors.candidateEmail}
              helperText={errors.candidateEmail}
              placeholder="e.g. name@example.com"
            />
          </Box>

          <Box>
            <Label text="Position" />
            <TextField
              fullWidth size="small"
              name="position"
              value={form.position}
              onChange={handleChange}
              error={!!errors.position}
              helperText={errors.position}
              placeholder="e.g. MERN Stack Developer"
            />
          </Box>

          <Box>
            <Label text="Interviewer Name" />
            <TextField
              fullWidth size="small"
              name="interviewerName"
              value={form.interviewerName}
              onChange={handleChange}
              error={!!errors.interviewerName}
              helperText={errors.interviewerName}
              placeholder="e.g. Alex Smith"
            />
          </Box>

          <Box>
            <Label text="Interview Date" />
            <TextField
              fullWidth size="small"
              name="interviewDate"
              type="date"
              value={form.interviewDate}
              onChange={handleChange}
              error={!!errors.interviewDate}
              helperText={errors.interviewDate}
              InputLabelProps={{ shrink: true }}
            />
          </Box>

          <Box>
            <Label text="Start Time" />
            <TextField
              fullWidth size="small"
              name="startTime"
              type="time"
              value={form.startTime}
              onChange={handleChange}
              error={!!errors.startTime}
              helperText={errors.startTime}
              InputLabelProps={{ shrink: true }}
            />
          </Box>

          <Box>
            <Label text="End Time" />
            <TextField
              fullWidth size="small"
              name="endTime"
              type="time"
              value={form.endTime}
              onChange={handleChange}
              error={!!errors.endTime}
              helperText={errors.endTime}
              InputLabelProps={{ shrink: true }}
            />
          </Box>

          <Box>
            <Label text="Description (optional)" />
            <TextField
              fullWidth size="small"
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="e.g. Initial Technical Round"
              multiline
              rows={2}
            />
          </Box>

          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end', pt: 1 }}>
            <Button variant="outlined" onClick={() => { setForm(initialState); setErrors({}); }}>
              Reset
            </Button>
            <Button variant="contained" type="submit">
              Submit
            </Button>
          </Box>
        </Stack>
      </Box>
    </Box>
  );
};

export default Forms;