import React from 'react'
import './Message.css';

const Message = ({id,chats}) => {
    
    const chat=chats.find(chate=>chate.id===id)
  return (
    <div className='messagecontainer'>
                <div className='begin'>
            <img className='profile' src={chat?.avatarUrl} alt={chats?.name}/>
            <div className='message'>
                <h5>{chat?.name}</h5>
                <p id='messages'>{chat?.lastMessage}</p>
            </div>

        </div>

    </div>
  )
}

export default Message