import React from 'react';
import Navbar from '../Components/Navbar/Navbar';
import { Outlet } from 'react-router';

const RootLayouts = () => {
    return (
        <div className='flex flex-col'>
            <Navbar />
            <div className='bg-base-300 min-h-screen flex-grow'>
                <Outlet />
            </div>
        </div>
    );
};

export default RootLayouts;