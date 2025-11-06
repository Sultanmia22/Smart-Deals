import React, { use } from 'react';
import { FcGoogle } from 'react-icons/fc';
import { AuthContext } from '../../AuthContent/AuthContext';
import { useLocation, useNavigate } from 'react-router';

const Register = () => {

    const { signInWithGoogle } = use(AuthContext)

    const location = useLocation()
    console.log(location)
    const navigate = useNavigate()

    // SIGN IN WITH GOOGLE 
    const handleGoolgeSingIn = () => {
        signInWithGoogle()
            .then(res => {
                const result = res.user;
                // console.log(result)
                alert('Google Sign In Successfully')
                const newUsers = {
                    name: result?.displayName,
                    email: result?.email,
                    image: result?.photoURL
                }

                navigate(location.state ? location.state : '/')

                //creat user in the database 
                fetch('https://smart-deals-api-server-psi.vercel.app/users', {
                    method: 'POST',
                    headers: {
                        'Content-type': 'application/json'
                    },
                    body: JSON.stringify(newUsers)
                })
                    .then(res => res.json())
                    .then(data => {
                        // console.log('after saving data',data)
                    })
            })
            .catch(er => {
                const error = er.message;
                // console.log(error)
                alert(error)
            })
    }

    return (
        <div className='min-h-screen flex flex-col justify-center items-center'>
            <h2 className='text-4xl text-gray-600 font-bold py-10'> Hello ! Welcome to the Smart Deals </h2>
            <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                <div className="card-body">
                    <form>
                        <fieldset className="fieldset">
                            <label className="label">Email</label>
                            <input type="email" className="input" placeholder="Email" />
                            <label className="label">Password</label>
                            <input type="password" className="input" placeholder="Password" />
                            <div><a className="link link-hover">Forgot password?</a></div>
                            <button className="btn btn-neutral mt-4">Register</button>
                            <button onClick={handleGoolgeSingIn} className='btn btn-outline hover:bg-white font-bold text-green-600 hover:border-green-900 ' type='button'><FcGoogle size={24} /> Continue with Google</button>
                        </fieldset>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Register;