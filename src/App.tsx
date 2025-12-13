import React from 'react';
import Button from '@mui/material/Button';
import AlarmIcon from '@mui/icons-material/Alarm';
import { ErrorProvider } from './application/context/ErrorContext'; 
import Test from "./presentation/components/Test";


function App() {
  return (
    <ErrorProvider>
      <div style={{ padding: '20px' }}>
        <Test/>
      </div>
    </ErrorProvider>
  );
}

export default App;
