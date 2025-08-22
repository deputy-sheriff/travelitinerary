import React from 'react';
import Sidebar from './Sidebar';
import { Outlet } from 'react-router-dom';

const Withside = () => {
  return (
    <div className="flex bg-gray-100 p-8 min-h-screen position-fixed w-[256px]">
      <Sidebar />
      <div className="flex-1 ml-5  bg-gray-100">
        <Outlet />
      </div>
    </div>
  );
};

export default Withside;
