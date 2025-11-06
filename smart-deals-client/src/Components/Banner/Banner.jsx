import React from 'react';
import { CiSearch } from 'react-icons/ci';

const Banner = () => {
    return (
        <div className='bg-linear-to-r from-[#FFE6FD] to-[#E0F8F5] py-[70px]'>
            <h1 className='text-5xl text-center font-bold'> Deal your <span className='text-primary'>Products</span> <br /> in a <span className='text-primary'>Smart</span> way ! </h1>
            <p className='text-center py-5'>SmartDeals helps you sell, resell, and shop from trusted local sellers — all in one place!</p>
            <div className='flex items-center justify-center'>
                <input type="text" className='px-4 py-3 bg-white border-0 rounded-l-full input' placeholder='search For Products, Categoriees...' />
                <button className='px-4 py-[12px] bg-white border-0 rounded-r-full btn-primary'> <CiSearch className='text-white' size={20} /> </button>
            </div>
            <div className='flex justify-center items-center mt-6 gap-4'>
                <button className='btn btn-primary border-0'>Watch All Products</button>
                <button className='btn btn-outline border border-[#632EE3]'>Post an Product</button>
            </div>
        </div>
    );
};

export default Banner;