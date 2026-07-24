import React from 'react';
import { Routes, Route } from 'react-router-dom';
import MeetingList from './MeetingList';
import MeetingCreate from './MeetingCreate';
import MeetingDetail from './MeetingDetail';
import './MeetingManagement.css';

const MeetingManagement = () => {
  return (
    <div className="meeting-management-container">
      <Routes>
        <Route path="/" element={<MeetingList />} />
        <Route path="/create" element={<MeetingCreate />} />
        <Route path="/detail/:id" element={<MeetingDetail />} />
      </Routes>
    </div>
  );
};

export default MeetingManagement;