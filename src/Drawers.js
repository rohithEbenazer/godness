import React, { useState, useEffect } from 'react';
import './Drawers.css';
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
  const [collapsed, setCollapsed] = useState(false);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isMobile = windowWidth < 600;  // adjust breakpoints
  const toggleCollapse = () => {
    setCollapsed(prev => !prev);
  }

  return (
    <div className={
      `drawer 
       ${collapsed && !isMobile ? 'drawer-collapsed-desktop' : ''} 
       ${isMobile && collapsed ? 'drawer-hidden-mobile' : ''} 
       ${isMobile && !collapsed ? 'drawer-open-mobile' : ''}`
    }>
      <button className="drawer-toggle" onClick={toggleCollapse}>
        <FaBars />
      </button>
      <div className="drawer-content">
        <div className="section top">
          <div className="item"><LuMessageCircleMore /><span>Chats</span></div>
          <div className="item"><IoIosCall /><span>Calls</span></div>
          <div className="item"><MdOutlineWifiTetheringErrorRounded /><span>Status</span></div>
        </div>
        <div className="section middle">
          <div className="item"><FaMeta /><span>Meta AI</span></div>
        </div>
        <div className="section bottom">
          <div className="item"><CiStar /><span>Starred Messages</span></div>
          <div className="item"><RiArchiveDrawerLine /><span>Archived Chats</span></div>
          <div className="item"><IoMdSettings /><span>Settings</span></div>
          <div className="item"><MdGroupRemove /><span>Profile</span></div>
        </div>
      </div>
    </div>
  );
}

export default Drawer;
