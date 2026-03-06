import React from 'react'
import './chatlist.css'
import { useState } from 'react'
import AddUser from './addUser/AddUser';

const Chatlist = () => {

const[addbtn,setAddbtn]=useState(false);

const handleaddbtn=()=>{
    setAddbtn((prev)=>!prev);
}

  return (
    <>
    <div className='chatlist'>
    <div className="search">
        <div className="searchBar">
            <img src="./search.png" alt="" />
            <input type="text" placeholder='Search' />

        </div>
    <img src={addbtn?"./minus.png":"./plus.png"} alt="" className='add' onClick={handleaddbtn} />
    
    </div>
    <div className="item">
        <img src="./avatar.png" alt="" />
       <div className="texts">
       <span>KG</span>
       <p>Hello KG</p>
       </div>

    </div>
    {/* ---copy--- */}

    <div className="item">
        <img src="./avatar.png" alt="" />
       <div className="texts">
       <span>KG</span>
       <p>Hello KG</p>
       </div>

    </div>


    {/* ---copy--- */}
    <div className="item">
        <img src="./avatar.png" alt="" />
       <div className="texts">
       <span>KG</span>
       <p>Hello KG</p>
       </div>

    </div>

    {/* ---copy--- */}
    <div className="item">
        <img src="./avatar.png" alt="" />
       <div className="texts">
       <span>KG</span>
       <p>Hello KG</p>
       </div>

    </div>
    </div>
    {
        addbtn?<AddUser/>:""
    }
    
    </>
  )
}

export default Chatlist