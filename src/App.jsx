import { Box } from '@mui/material';
import { Routes, Route } from 'react-router-dom';
import Sidebar from './component/Sidebar/Sidebar';
import Dashboard from './component/Dashbord/Dashbord';
import StatusInterview from './component/StatusInterview/StatusInterview';
import Forms from './component/forms/Forms';
import './App.css';

export default function App() {
  return (
    <Box sx={{ display: 'flex' }}>
      <Sidebar />
      <Box component="main" sx={{ flexGrow: 1, minHeight: '100vh', backgroundColor: '#f9fafb', pt: { xs: 7, sm: 0 } }}>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/forms" element={
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-start', minHeight: '100vh', pt: 6 }}>
              <Forms />
            </Box>
          } />
          <Route path="/status-interview" element={<StatusInterview />} />
        </Routes>
      </Box>
    </Box>
  );
}
