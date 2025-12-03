import React from 'react';
import Button from '@mui/material/Button';        
import AlarmIcon from '@mui/icons-material/Alarm';

function App() {
  return (
    <div style={{ padding: '20px' }}>
      <Button variant="contained" color="primary" startIcon={<AlarmIcon />}>
        Hello MUI
      </Button>
    </div>
  );
}

export default App;
