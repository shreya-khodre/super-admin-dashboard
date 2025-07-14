
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';;
import Sidebar from './components/sidebar';
import AgencyCenters from './pages/agencyCenters';
import Users from './pages/users';
import Dashboard from './pages/dashboard';

function App() {
  return (
    <Router>
      
  <div className="flex">
    
    <Sidebar />
    
    <div className="flex-1 md:ml-64 bg-[#101827] text-white min-h-screen">
      <Routes>
      
        <Route path="/" element={<Dashboard />} />
        <Route path="/users" element={<Users />} />
        <Route path="/agency-centers" element={<AgencyCenters />} />
      </Routes>
    </div>
  </div>
</Router>

  );
}

export default App;


