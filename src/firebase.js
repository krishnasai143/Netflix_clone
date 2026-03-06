import { initializeApp } from "firebase/app";
import {createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, signOut} from "firebase/auth";
import {addDoc, collection, getFirestore} from "firebase/firestore"
import { toast } from "react-toastify";
const firebaseConfig = {
  apiKey: "AIzaSyDLkjhc9pmzCfTSE8Up_BaUdDIt0yBnjd0",
  authDomain: "netflix-clone-7384c.firebaseapp.com",
  projectId: "netflix-clone-7384c",
  storageBucket: "netflix-clone-7384c.firebasestorage.app",
  messagingSenderId: "202214059325",
  appId: "1:202214059325:web:27c6ea8e5040c5484b6954"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const signup = async (name,email,password) =>{
    try{
        const res = await createUserWithEmailAndPassword(auth,email,password);
        const user = res.user;
        await addDoc(collection(db,"user"),{
            uid : user.uid,
            name,
            authprovider:"local",
            email,
        });
    }
    catch(error){
        console.log(error);
        toast.error(error.code.split('/')[1].split('-').join(" "));
    }

}
const login = async (email,password)=>{
    try{
       await signInWithEmailAndPassword(auth,email,password);
    }catch(error){
        console.log(error);
        toast.error(error.code.split('/')[1].split('-').join(" "));
    }
    
}
const logout = ()=>{
    signOut (auth);
}

export {auth, db , login ,signup ,logout}