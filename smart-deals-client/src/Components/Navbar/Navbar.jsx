import React, { use } from 'react';
import { Link, NavLink } from 'react-router';
import { AuthContext } from '../../AuthContent/AuthContext';

const Navbar = () => {

  const { user ,signOutUser} = use(AuthContext)

  const links = <>
    <li className='nav-text'> <NavLink to='/'> Home </NavLink> </li>
    <li className='nav-text'> <NavLink to='/allproducts'> All Products </NavLink> </li>

    {
      user && <>
        <li className='nav-text'> <NavLink to='/myproducts'> My Producst </NavLink> </li>
        <li className='nav-text'> <NavLink to='/mybids'> My Bids </NavLink> </li>
        <li className='nav-text'> <NavLink to='/creatProduct'> Creat A Product </NavLink> </li>
      </>

    }
  </>

    // SIGN OUT USER 
    const handleSingOutUser = () => {
      signOutUser()
      .then(res => {
        alert('Successfull Signout')
      })
    }

  return (
    <div className="navbar bg-base-100 shadow-sm">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
          </div>
          <ul
            tabIndex="-1"
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow ">
           {
            links
           }
          </ul>
        </div>
        <a className="btn btn-ghost text-xl">Smart <span className='text-red-600'>Deals</span></a>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          {
            links
          }
        </ul>
      </div>
      <div className="navbar-end">
        {user ?
          <div>
            <Link onClick={handleSingOutUser} className='btn btn-neutral'>Sing Out</Link>
          </div> :
          <div className='flex gap-3 items-center'>
            <Link className='btn btn-neutral'>Login</Link>
            <Link to='/register' className='btn btn-secondary'>Register</Link>
          </div>
        }
      </div>
    </div>
  );
};

export default Navbar;