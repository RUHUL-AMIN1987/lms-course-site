import React, { useContext, useState } from 'react';
import logoImg from '../assets/logo-light.png'
import { Link } from 'react-router';
import { AuthContext } from '../Context/AuthContext';


const Header = () => {
    const result = useContext(AuthContext);
    console.log(result);
    const [show, setShow] = useState();
    const Links = (
                    <>
                        <Link to={'/'} className='text-white pr-5'><a>Home</a></Link>
                        <Link to={'my-profile'} className='text-white'><a>My Profile</a></Link>
                    </>
                );
    return (
        <div className="navbar bg-gradient-to-r from-cyan-400 via-blue-600 to-cyan-400 shadow-sm">
            <div className="navbar-start  ">
                <div className="dropdown">
                <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden ">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                </div>
                <ul
                    tabIndex="-1"
                    className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                    
                    <ul className="p-2">
                       {Links}
                    </ul>
                    
                </ul>
                </div>
                <Link to={"/"}><img className='w-40' src={logoImg} alt="" /></Link>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1">
                {Links}
                </ul>
            </div>
            <div className="navbar-end">
                <Link className='btn btn-primary' to={"/registration"}>{<button
                className="btn btn-primary"
                onClick={() => setShow(!show)}
                >
                {show ? 'Sign In' : 'Sign Up'}
            </button>}</Link>
            </div>
            </div>
    );
};

export default Header;