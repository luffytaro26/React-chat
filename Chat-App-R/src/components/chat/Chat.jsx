import React, { useState,useRef } from 'react'
import './chat.css'
import EmojiPicker from 'emoji-picker-react';
import { useEffect } from 'react';


const Chat = () => {

    const[open,setOpen]=useState(false);
    const [text,setText]=useState("");
    const endRef=useRef(null)

    useEffect(()=>{
        endRef.current?.scrollIntoView({behavior:"smooth"});
    })
{/*Hnadling emojis  */}
    const handlemojiClick=()=>{
        setOpen(!open);
    }
   

{/*Hnadling text  */}
    const handleText=(e)=>{
        setText(e.target.value);
    }
{/*transfer emojis to input-files  */}

     const handleEmoji=(e)=>{
        setText(prev=>prev+e.emoji);
        setOpen(false);

    }
    // console.log(text);


{/*Use-Ref-hook*/}
  return (
    <>
    <div className='chat'>
        <div className="top">
            <div className="user">
                <img src="./avatar.png" alt="" />
                <div className="texts">
                    <span>KG</span>
                    <p>Lorem ipsum dolor sit amet</p>
                </div>
            </div>

            <div className="icons">
                <img src="./phone.png" alt="" />
                <img src="./video.png" alt="" />
                <img src="./info.png" alt="" />
            </div>
        </div>
        <div className="center">
            <div className="message">
                <img src="./avatar.png" alt="" />
                <div className="texts">
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis at aliquid corporis fugit numquam harum iure rem voluptates magnam illum tempora, provident rerum sed incidunt sit iusto placeat modi distinctio.</p>
                    <span>i min ago</span>
                </div>
            </div>
        {/* Dup msg*/}
        <div className="message own">
                
                <div className="texts">
                    
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis at aliquid corporis fugit numquam harum iure rem voluptates magnam illum tempora, provident rerum sed incidunt sit iusto placeat modi distinctio.</p>
                    <span>i min ago</span>
                </div>
            </div>

            <div className="message">
            <img src="./avatar.png" alt="" />
                
                <div className="texts">
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis at aliquid corporis fugit numquam harum iure rem voluptates magnam illum tempora, provident rerum sed incidunt sit iusto placeat modi distinctio.</p>
                    <span>i min ago</span>
                </div>
            </div>
            <div className="message own">
                
                <div className="texts">
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis at aliquid corporis fugit numquam harum iure rem voluptates magnam illum tempora, provident rerum sed incidunt sit iusto placeat modi distinctio.</p>
                    <span>i min ago</span>
                </div>
            </div>
            <div className="message">
            <img src="./avatar.png" alt="" />
                
                <div className="texts">
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis at aliquid corporis fugit numquam harum iure rem voluptates magnam illum tempora, provident rerum sed incidunt sit iusto placeat modi distinctio.</p>
                    <span>i min ago</span>
                </div>
            </div>
            <div className="message own">
                
                <div className="texts">
                <img src="./Sungjinwoo.jpg" alt="" />
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis at aliquid corporis fugit numquam harum iure rem voluptates magnam illum tempora, provident rerum sed incidunt sit iusto placeat modi distinctio.</p>
                    <span>i min ago</span>
                </div>
            </div>
        {/* Dup msg ends here*/}

        {/* Use-ref hook*/}
        <div ref={endRef}></div>
        </div>
        <div className="bottom">
            <div className="icons">
                <img src="./img.png" alt="" />
                <img src="./camera.png" alt="" />
                <img src="./mic.png" alt="" />
            </div>
            <input type="text" placeholder='type a message...' 
            value={text}
             onChange={handleText}/>
                <div className="emoji">
                    <img src="./emoji.png" alt="" onClick={handlemojiClick}/>
                    <div className="picker">
                    <EmojiPicker open={open} onEmojiClick={handleEmoji}/>
                    </div>
                </div>
                <button className='sendButton'>Send</button>
        </div>
    </div>
    </>
  )
}

export default Chat