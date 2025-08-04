import React from 'react';
import { BrowserRouter as Router, Routes, Route, BrowserRouter } from 'react-router-dom';
import DataPage from './Components/DataPage';  
import ConfirmationTimer from './Components/ConfirmationTimer'; 

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ConfirmationTimer />} /> 
        <Route path="/data" element={<DataPage />} />
      </Routes>
    </BrowserRouter>
  );

}

export default App;
