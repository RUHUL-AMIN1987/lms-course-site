// import { createUserWithEmailAndPassword } from 'firebase/auth';
import React, { useState } from 'react';
import { Link } from 'react-router';
import { useContext } from 'react';
// import { auth } from '../component/Firebase.init';
import toast from 'react-hot-toast';
import { FaEye, FaRegEyeSlash } from 'react-icons/fa';
import { AuthContext } from '../Context/AuthContext';



const Registration = () => {
    const {createUserWithEmailAndPasswordFun} = useContext(AuthContext)
    const [show, setShow] = useState(false);
    const handleRegister = (e) => {
    e.preventDefault();

    const email = e.target.email.value;
    const password = e.target.password.value;
    
    const exPre = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/;
;
    if(!exPre.test(password)){
        toast.error('Your password should be strong: min 8 chars, include uppercase, lowercase, number & special character.'
                
        );
    return;
    };
    

    createUserWithEmailAndPasswordFun(email, password)
        .then((res)=>{
            console.log(res)
            toast.success('Registration Successfully')
            })
            .catch((error)=>{
            console.log(error);
            toast.error(error.message)
        }); 
  };
    return (
        <div>
            <div className='flex justify-center h-[640px] items-center bg-cyan-100'>
                <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl py-5">
                        <h1 className='font-semibold text-2xl text-center'>Register your account</h1>
                    <div className="card-body">
                        <form onSubmit={handleRegister}>
                            <fieldset className="fieldset">
                                {/* Name */}
                                <label className="label">Name</label>
                                <input type="text" 
                                        name='name'
                                        className="input" 
                                        placeholder="Your Name" />
                                {/* Image*/}
                                <label className="label">Image URL</label>
                                <input type="url" 
                                        name='photoURl'
                                        className="input" 
                                        placeholder="Your Image URL" />
                                {/* Email  */}
                                <label className="label">Email</label>
                                <input type="email"
                                        name="email"
                                        className='input'
                                        placeholder="example@gmail.com"
                                />
                                {/* Password  */}
                                <div className='relative'>
                                    <label className="label">Password</label>
                                    <input  type={show? "text" :"password"}
                                            name='password'
                                            className="input"
                                            placeholder="*******"
                                    />
                                    <span onClick={()=>setShow(!show)} className='absolute z-5 right-6 top-8 cursor-pointer'>
                                        {show ? <FaEye /> : <FaRegEyeSlash />}
                                    </span>
                                </div>
                                <button className="btn btn-primary mt-4">Register</button>
                                <p className="font-semibold text-center pt-5">Already have an account?{ " "} 
                                    <Link className='text-red-400 hover:underline' to="/login">Sign In</Link></p>
                            </fieldset>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Registration;