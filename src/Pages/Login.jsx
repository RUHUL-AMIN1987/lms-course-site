import React from 'react';
import { Link } from 'react-router';

const Login = () => {
    return (
        
        <div>
            <div className='flex justify-center h-[640px] items-center bg-cyan-100'>
             <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl py-5">
                    <h1 className='font-semibold text-2xl text-center'>Login Form</h1>
                <div className="card-body">
                    <fieldset className="fieldset">
                        <label className="label">Email</label>
                        <input type="email" className="input" placeholder="Email" />
                        <label className="label">Password</label>
                        <input type="password" className="input" placeholder="Password" />
                        <div><a className="link link-hover">Forgot password?</a></div>
                        <button className="btn btn-neutral mt-4">Login</button>
                        <p className='font-semibold text-center pt-5'>Don't have a Account? { " "}  
                            <Link className='text-red-400 hover:underline ' to="/registration">Register</Link></p>
                    </fieldset>
                </div>
            </div>
        
        </div>
        </div>
    );
};

export default Login;