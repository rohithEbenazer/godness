import React from 'react'
import './Chater.css';

const Chater = ({chats,handleChatContainerClick}) => {

    chats.forEach(chat=>{
        const word=chat.lastMessage.length>10 ? chat.lastMessage.slice(0,20)+"...": chat.lastMessage;
    console.log(word);}

)

    

    
  return (
    <div>
    {chats.map(chat=>
    
    <div className='scrollcontainer'>
    <div key={chat.id} className='chatercontainer' onClick={()=>handleChatContainerClick(chat.id)}>
        {console.log(chat.avatarUrl)}
        
        <div className='start'>
            <img className='profile' src={chat.avatarUrl} alt={chats.name}/>
            <div className='message'>
                <h5>{chat.name}</h5>
                <p id='messages'>{chat.lastMessage}</p>
            </div>

        </div>
        <div className='mcountc
        ontainer'>
            <div className='end'>
                <p id="lastmessage">{chat.lastMessageTime}</p>
                <p id="munread">{chat.unreadCount}</p>
            </div>

        </div>
    </div>
    </div>
    )}
    </div>
  )
}

export default Chater