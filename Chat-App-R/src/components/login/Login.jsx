import {useState} from 'react'
import './login.css'
import { toast } from 'react-toastify';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth, db } from "../../lib/firebase";
import { doc, setDoc } from "firebase/firestore"; 
import upload from '../../lib/upload';

const Login = () => {
    const[avatar,setAvatar]=useState({
        file:null,
        url:""
    });

    const handleavatar=(e)=>{
        if(e.target.files[0]){
        setAvatar({
            file:e.target.files[0],
            url:URL.createObjectURL(e.target.files[0])
        })}

    }

    const handlelogin=(e)=>{
        e.preventDefault();
        toast.warn("hello")


    }

    const handleregister= async (e)=>{
        e.preventDefault();
        const formData = new FormData(e.target);
        const {username,email,password}= Object.fromEntries(formData);
        console.log(auth);
        
        // console.log(username,email,password);
        try{
            const res = await createUserWithEmailAndPassword(auth,email,password);
            let imgUrl =await upload(avatar.file);
            

// Add a new document in collection "cities"
await setDoc(doc(db, "users", res.user.uid), {
  username,
  email,
  id:res.user.uid,
  blocked:[],
});

await setDoc(doc(db, "userschats", res.user.uid), {
    chats:[],
  });


toast.success("Account created successfully")
        }catch(err){
            console.log(err);
            toast.error(err.message)

        }
        
        
    }
  return (
    <>
    <div className="login">
        <div className="item">
            <h2>Welcome-back</h2>
            <form onSubmit={handlelogin}>
                <input type="email" placeholder='Enter your email adress' name='email' />
                <input type="password" placeholder='Enter your password' name='password' />
                <button>Sign-In</button>
            </form>
        </div>
        <div className="separator"></div>
        <div className="item">
            <h2>Create Account</h2>
            <form onSubmit={handleregister}>
                <label htmlFor="file">
                <img src={avatar.url || "./avatar.png"} alt="" />
                    Upload an Image</label>
                
                <input type="file" name="" id="file" style={{display:"none"}} onChange={handleavatar}/>
                <input type="text" placeholder='Enter username' name='username' />
                <input type="email" placeholder='Enter your email adress' name='email' />
                <input type="password" placeholder='Enter your password' name='password' />
                <button>Create-Account</button>
            </form>
        </div>

    </div>
    </>
  )
}

export default Login