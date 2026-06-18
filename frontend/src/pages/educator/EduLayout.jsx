import React from 'react';
import { Routes, Route } from "react-router-dom";
import EduNavbar from '../../components/educator/EduNavbar';
import Footer from '../../components/educator/Footer';
import EduDashboard from './EduDashboard';
import { Outlet } from 'react-router-dom';
//import Sidebar from '../../components/admin/Sidebar';

const EduLayout = () => {
  return (
    <>
      <EduNavbar />
      

      <Routes>
        <Route path="/edudashboard" element={<EduDashboard />} />
      </Routes>

      <Footer />
    </>
    );
};
    export default EduLayout;