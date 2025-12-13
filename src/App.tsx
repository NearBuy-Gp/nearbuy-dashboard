import React from 'react';
import Button from '@mui/material/Button';
import AlarmIcon from '@mui/icons-material/Alarm';
import { ErrorProvider } from './application/context/ErrorContext'; 
import Test from "./presentation/components/global/Test";
import GlobalInterceptorHandler  from "./presentation/components/GlobalInterceptorHandler";
import { axiosClient } from "./infrastructure/network/axiosClient";

function App() {


  return (
    <ErrorProvider>
      {/* Setup interceptor once */}
      <GlobalInterceptorHandler />
      <div style={{ padding: "2rem" }}>
      
      </div>
    </ErrorProvider>
  );
}
export default App;


