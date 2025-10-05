//chats.js
import React from 'react';
import { TbEdit } from "react-icons/tb";
import { IoFilter } from "react-icons/io5";
import { VscSearch } from "react-icons/vsc";
import './Chats.css';
import Chater from './Chater';
const Chats = ({chats,handleChatContainerClick}) => {
  return (
    <div className='chatscontainer' >
      <div className='chattop' >
        <div className='chattlogo'>
      <h3>Chats</h3>
        </div>
        <div className='chatfilter'>
          <TbEdit />
          <IoFilter />

        </div>
      </div>
      <div className='searchcontainer'>
        <div className='searchicon'>
          <VscSearch />
        </div>
        <div className='inputtag'>
          <input type='text' placeholder='Search or start a new chat'></input>
        </div>

      </div>
      <div className='scroll'>
        <Chater chats={chats} handleChatContainerClick={handleChatContainerClick}/>

      </div>
    </div>
  )
}

export default Chats