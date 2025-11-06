import React, { useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut } from 'firebase/auth';
import { auth } from '../Firebase/Firebase.init';
const googleProvider = new GoogleAuthProvider();
const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(null)

    const [loading, setLoading] = useState(true)

    // CREAT USERS FUNCTION
    const creatUser = (email, password) => {
        setLoading(true)
        return createUserWithEmailAndPassword(auth, email, password)
    }

    // SIGN IN USERS 
    const signInUser = (email, password) => {
        setLoading(true)
        return signInWithEmailAndPassword(auth, email, password)
    }

    // SIGN IN WITH GOOGLE 
    const signInWithGoogle = () => {
        setLoading(true)
        return signInWithPopup(auth, googleProvider)
    }


    // CURRENT USERS OBSERVETION 

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser)
            if (currentUser) {
                const loggedUser = { email: currentUser.email }
                fetch('https://smart-deals-api-server-psi.vercel.app/getToken', {
                    method: 'POST',
                    headers: {
                        'Content-type': 'application/json'
                    },
                    body: JSON.stringify(loggedUser)
                })
                    .then(res => res.json())
                    .then(data => {
                        console.log('after getting data', data)
                        localStorage.setItem('token', data.token)
                    })
            }
            else {
                localStorage.removeItem('token')
            }
            setLoading(false)
        })

        return () => {
            unsubscribe()
        }

    }, [])






    //SIGN OUT USER 

    const signOutUser = () => {
        return signOut(auth)
    }

    const authInfo = {
        creatUser,
        user,
        loading,
        signInUser,
        signInWithGoogle,
        signOutUser,
    }

    return (
        <AuthContext value={authInfo}>
            {children}
        </AuthContext>
    );
};

export default AuthProvider;