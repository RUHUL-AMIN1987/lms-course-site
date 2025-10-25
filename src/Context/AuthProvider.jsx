import React, { useState } from 'react';
import { AuthContext } from './AuthContext';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signInWithPopup,   } from 'firebase/auth';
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
    
    const authInfo = {
        user,
        setUser,
        createUserWithEmailAndPasswordFun,
        signInWithEmailAndPasswordFun,
        popupFun,
        
    };

    return (
        <AuthContext.Provider value={authInfo}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;
