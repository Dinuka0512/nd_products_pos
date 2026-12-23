
import {
    createUserWithEmailAndPassword,
    GoogleAuthProvider,
    signInWithEmailAndPassword,
    signInWithPopup,
    signOut,
} from "firebase/auth";

import {
    doc,
    setDoc,
    serverTimestamp,
    getDoc
} from "firebase/firestore";

import { auth, db } from "../lib/firebase";

import type { UserType, UserProfileType } from "@/types/userType";

export const register = async (user: UserType) => {

    // Create Firebase Authentication Account
    const userCredential = await createUserWithEmailAndPassword(
        auth,
        user.email,
        user.password
    );

    // Get Firebase User
    const firebaseUser = userCredential.user;

    // Create User Profile
    const userData: UserProfileType = {
        uid: firebaseUser.uid,
        fullName: user.fullName,
        email: user.email,
        phone: user.phone,
        createdAt: serverTimestamp() as unknown as UserProfileType["createdAt"]
    };

    // Save User Profile to Firestore
    await setDoc(doc(db, "users", firebaseUser.uid), userData);
    
    return firebaseUser;
};

export const googleSignUp = async () =>{
    const provider = new GoogleAuthProvider();
    const userCredential = await signInWithPopup(auth, provider);
    const firebaseUser = userCredential.user;
    
    await setDoc(
        doc(db,"users", firebaseUser.uid),
         {
            uid: firebaseUser.uid,
            fullName: firebaseUser.displayName ?? "",
            email: firebaseUser.email ?? "",
            phone: firebaseUser.phoneNumber ?? "",
            photoURL: firebaseUser.photoURL ?? "",
            createdAt: serverTimestamp()
        },
        { merge: true }
    )

    return firebaseUser;
}

export const login = async (email:string, password:string) => { 
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    return userCredential.user;
}

export const loginWithGmail = async () => {
    const provider = new GoogleAuthProvider();
    const userCredential = await signInWithPopup(auth, provider);
    const firebaseUser = userCredential.user;
    await setDoc(
        doc(db, "users", firebaseUser.uid),
        {
            uid:firebaseUser.uid,
            fullName:firebaseUser.displayName??"",
            email:firebaseUser.email??"",
            phone:firebaseUser.phoneNumber??"",
            photoURL:firebaseUser.photoURL??"",
            createAt:serverTimestamp()
        },
        {merge:true}
    );

    return firebaseUser;
}

export const logOut = async () => {
    await signOut(auth);
}

export const getUserData = async (uid:string)=>{
    const userRef = doc(db, "users", uid);
    const userSnap = await getDoc(userRef);

    if (!userSnap.exists()) {
        return null;
    }

    return userSnap.data();
}