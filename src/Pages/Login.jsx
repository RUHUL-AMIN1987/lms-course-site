import { GoogleAuthProvider, signInWithEmailAndPassword, signInWithPopup, signOut } from 'firebase/auth';
import React, { useState } from 'react';
import { FaEye, FaRegEyeSlash } from 'react-icons/fa';
import { Link, useNavigate } from 'react-router';
import { auth } from '../component/Firebess.init';
import toast from 'react-hot-toast';
import { RiGoogleLine } from 'react-icons/ri';



const googleSignIn = new GoogleAuthProvider();

const Login = () => {
    const [user, setUser] = useState(null);
    const [show, setShow] = useState(false);
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const handleLogin = (e) =>{
        e.preventDefault();
        const email = e.target.email.value;
        const password = e.target.password.value;
        console.log(email, password);
        setLoading(true);
        signInWithEmailAndPassword(auth, email, password)
        .then((res) =>{
            console.log(res);
            setUser(res.user);
            toast.success('Login Successfully');
            // navigate('/my-profile')
        })
        .catch((err) =>{
            console.log(err);
            toast.error(err.message);
        })
        .finally(() => setLoading(false));
    };
    const handleSignOut = () =>{
        setLoading(true);
        signOut(auth)
        .then(()=>{
            toast.success('Sign Out Successful');
            setUser(null);
        })
        .catch((e)=>{
            toast.error(e.message);
        })
        .finally(() => setLoading(false));
    };
    const handleGoogleSignIn = () => {
    signInWithPopup(auth, googleSignIn)
        .then((result) => {
        const loggedUser = result.user;
        setUser(loggedUser);
        toast.success('Sign-in successful');
        // navigate('/my-profile');
        })
        .catch((e) => {
        toast.error(e.message);
        });
       
    };
    console.log(user);
    return ( 
        <div>
            <div className='flex justify-center h-[640px] items-center bg-cyan-100'>
             <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl py-5">
                    <h1 className='font-semibold text-2xl text-center'>Login Form</h1>
                <div className="card-body">
                    {user ?( 
                        <div className='text-center space-y-3'>
                        <img src={user?.photoURL || 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/12/User_icon_2.svg/480px-User_icon_2.svg.png'} alt="" 
                        className='w-20 h-20 rounded-full mx-auto'/>
                        <h2 className='text-2xl font-semibold'>{user?.displayName || 'Guest'}</h2>
                        <p className='text-x1 font-semibold'>{user.email}</p>
                        <button onClick={handleSignOut} className='btn btn-primary'>Sign Out</button>
                        </div>) : 
                    
                    (<form onSubmit={handleLogin}>
                        <fieldset className="fieldset">
                            <label className="label">Email</label>
                            <input 
                                type="email" 
                                name='email'
                                className="input" 
                                placeholder="Email" 
                            />
                            <label className="label">Password</label>
                            <div className='relative'>
                                <input 
                                type={show? "text" :"password"}
                                name='password' 
                                className="input" 
                                placeholder="Password" 
                                />
                                <span onClick={()=>setShow(!show)} className='absolute right-6 top-4 cursor-pointer'>
                                    {show ? <FaEye /> : <FaRegEyeSlash />}
                                </span>
                            </div>
                            <div><a className="link link-hover">Forgot password?</a></div>
                            <button className="btn btn-neutral mt-4">Login</button>
                             <button
                                type="button"
                                onClick={handleGoogleSignIn}
                                className="btn mt-2"
                                >
                                <RiGoogleLine /> Continue With Google
                            </button>
                            <p className='font-semibold text-center pt-5'>Don't have a Account? { " "}  
                                <Link className='text-red-400 hover:underline ' to="/registration">Register</Link></p>
                        </fieldset>
                    </form>)}
                </div>
            </div>
        
        </div>
        </div>
    );
};

export default Login;