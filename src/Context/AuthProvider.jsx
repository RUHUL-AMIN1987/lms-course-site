import React, { useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import { createUserWithEmailAndPassword, onAuthStateChanged, sendPasswordResetEmail, signInWithEmailAndPassword, signInWithPopup,   } from 'firebase/auth';
import { auth } from '../component/Firebase.init';
import { GoogleAuthProvider } from 'firebase/auth';


const googleSignIn = new GoogleAuthProvider();

const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);


    const createUserWithEmailAndPasswordFun = (email, password) =>{
        return createUserWithEmailAndPassword(auth, email, password)
    };
    const signInWithEmailAndPasswordFun = (email, password) =>{
        return signInWithEmailAndPassword(auth, email, password)
    };
    const popupFun = () =>{
        return signInWithPopup(auth, googleSignIn)
    };
    const resetEmailPassword = (email) =>{
        return sendPasswordResetEmail(auth, email)
    };
    
    useEffect (()=>{
       const unSubscribe=onAuthStateChanged(auth,(currentUser)=>{
            setUser(currentUser)
        })
        return()=>unSubscribe()
    });
    const authInfo = {
        user,
        createUserWithEmailAndPasswordFun,
        signInWithEmailAndPasswordFun,
        popupFun,
        resetEmailPassword,
        
    };
    return (
        <AuthContext.Provider value={authInfo}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;
