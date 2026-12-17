
import {
    createUserWithEmailAndPassword,
    GoogleAuthProvider,
    signInWithPopup,
} from "firebase/auth";

import {
    doc,
    setDoc,
    serverTimestamp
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

export const googleSignIn = async () =>{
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