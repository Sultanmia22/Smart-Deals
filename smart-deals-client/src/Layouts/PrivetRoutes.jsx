import React, { use } from 'react';
import { AuthContext } from '../AuthContent/AuthContext';
import { Navigate, useLocation } from 'react-router';

const PrivetRoutes = ({children}) => {

    const location = useLocation()


    const {user , loading} = use(AuthContext) 

    if(loading){
        return <div className='flex flex-col min-h-screen justify-center items-center'>  <h2 className='text-4xl font-semibold'> Loading </h2> </div>
    }

    if(user){
        return children
    }

    return <Navigate state={location.pathname} to='/register'></Navigate>
};

export default PrivetRoutes;