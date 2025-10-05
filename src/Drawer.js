/*Drawer.js*/
import React from 'react'
import './Drawer.css';
import { useState } from 'react';
import { FaBars } from "react-icons/fa6";
import { LuMessageCircleMore } from "react-icons/lu";


import { IoIosCall } from "react-icons/io";
import { MdOutlineWifiTetheringErrorRounded } from "react-icons/md";
import { FaMeta } from "react-icons/fa6";
import { CiStar } from "react-icons/ci";
import { RiArchiveDrawerLine } from "react-icons/ri";
import { IoMdSettings } from "react-icons/io";
import { MdGroupRemove } from "react-icons/md";



const Drawer = () => {
    const [barClick,setBarClick]=useState(false);
    const handleBar=()=>{
        console.log('barclicked');
        setBarClick(!barClick)

    }
  return (
    <div className={`drawecontainer ${barClick ? '':'shrink'}`}>
        <button className='bar' onClick={handleBar}><FaBars /></button>
        <div className='starts'>
            <div className='chat'>
                <LuMessageCircleMore />
                <p>chats</p>
            </div>
             <div className='call'>
                <IoIosCall />

               <p>calls</p>
            </div>
             <div className='status'>
                <MdOutlineWifiTetheringErrorRounded />

               <p>status</p>
            </div>
            </div>
             <div className='middle'>
                <div className='middletop'>
                    <div className='meta'>
                    <FaMeta />
                    <p>Meta</p>
                    </div>
                    </div>
                    <div className='middlebottom'>
                         <div className='star'>
                            <CiStar />
                            <p>starred Message</p>

                        </div>
                        <div className='archived'>
                            <RiArchiveDrawerLine />
                           <p>Archived chats</p>

                        </div>

                    </div>
                    </div>
                       <div className='bottom'>
                        <div className='setting'>
                            <IoMdSettings />
                           <p>Setting</p>

                        
                        </div>
                        <div className='profiles'>
                            <MdGroupRemove />
                            <p>profile</p>
                        
                        </div>

                    </div>
                
                </div>
                
            
            

    


    
  )
}

export default Drawer