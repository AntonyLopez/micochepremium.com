import React from 'react';
import { Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import CarDetail from './pages/CarDetail';

function App() {
  return (
    <MainLayout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/coche/:slug" element={<CarDetail />} />
        {/* Placeholder for future routes */}
        <Route path="*" element={<Home />} />
      </Routes>
    </MainLayout>
  );
}

export default App;
