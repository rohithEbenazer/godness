// AAp.css
import React from 'react';
import './App.css';
import Drawer from './Drawer.js';
import Chats from './Chats.js';
import {useState} from 'react';
import Message from './Message.js';


function App() {
  const [id,setId]=useState([]);
  const handleChatContainerClick=(iden)=>{
    console.log(id);

    setId(null);
    setId(iden);

  }
  const [chats] = useState([
    {
      id: "1",
      name: "Zoho Aspirants ❤️",
      avatarUrl: "https://www.w3schools.com/html/pic_trulli.jpg",
      lastMessage: "Yesss",
      lastMessageSender: "shakthi",
      lastMessageTime: "04:09",   // could also be a Date object
      unreadCount: 13,
      isGroup: false
    },
    {
      id: "2",
      name: "Curious freaks Coding Community",
      avatarUrl: "/avatars/curious.png",
      lastMessage: "Nope",
      lastMessageSender: "Niranjani S",
      lastMessageTime: "Yesterday",
      unreadCount: 32,
      isGroup: true
    },
    {
      id: "3",
      name: "Web Dev Tamil",
      avatarUrl: "/avatars/webdevtamil.png",
      lastMessage: "NodeJSNotesForProfessionals.pdf · 334 pages",
      lastMessageSender: "Karthikeyan V",
      lastMessageTime: "Yesterday",
      unreadCount: 11,
      isGroup: true
    },
    {
      id: "4",
      name: "CP's Discussion Group",
      avatarUrl: "/avatars/cpgroup.png",
      lastMessage: "This message was deleted.",
      lastMessageSender: "ST",
      lastMessageTime: "Yesterday",
      unreadCount: 96,
      isGroup: true
    },
    {
      id: "5",
      name: "Knowyy Perks and Events",
      avatarUrl: "/avatars/knowyy.png",
      lastMessage: "We are glad to become the community partner.",
      lastMessageSender: "Mohneesh Gupta",
      lastMessageTime: "Yesterday",
      unreadCount: 9,
      isGroup: true
    },
    {
      id: "6",
      name: "Namma Thaan 😈",
      avatarUrl: "/avatars/namma.png",
      lastMessage: "Ipom than cls poitu Iruku",
      lastMessageSender: "Vishnu",
      lastMessageTime: "Yesterday",
      unreadCount: 0,
      isGroup: true
    },
    {
      id: "7",
      name: "PrepInsta Prime 2026A19",
      avatarUrl: "/avatars/prepinsta.png",
      lastMessage: "LTIMindtree 2026 Hiring – Are You Ready? Confused...",
      lastMessageSender: "Mentor",
      lastMessageTime: "Yesterday",
      unreadCount: 21,
      isGroup: true
    },
    {
    id: "8",
    name: "Zoho Aspirants ❤️",
    avatarUrl: "https://www.w3schools.com/html/pic_trulli.jpg",
    lastMessage: "Yesss",
    lastMessageSender: "Shakthi",
    lastMessageTime: "04:09",
    unreadCount: 13,
    isGroup: false,
  },
  {
    id: "9",
    name: "Curious Freaks Coding Community",
    avatarUrl: "/avatars/curious.png",
    lastMessage: "Nope",
    lastMessageSender: "Niranjani S",
    lastMessageTime: "Yesterday",
    unreadCount: 32,
    isGroup: true,
  },
  {
    id: "10",
    name: "Web Dev Tamil",
    avatarUrl: "/avatars/webdevtamil.png",
    lastMessage: "NodeJSNotesForProfessionals.pdf · 334 pages",
    lastMessageSender: "Karthikeyan V",
    lastMessageTime: "Yesterday",
    unreadCount: 11,
    isGroup: true,
  },
  {
    id: "11",
    name: "CP's Discussion Group",
    avatarUrl: "/avatars/cpgroup.png",
    lastMessage: "This message was deleted.",
    lastMessageSender: "ST",
    lastMessageTime: "Yesterday",
    unreadCount: 96,
    isGroup: true,
  },
  {
    id: "12",
    name: "Knowyy Perks and Events",
    avatarUrl: "/avatars/knowyy.png",
    lastMessage: "We are glad to become the community partner.",
    lastMessageSender: "Mohneesh Gupta",
    lastMessageTime: "Yesterday",
    unreadCount: 9,
    isGroup: true,
  },
  {
    id: "13",
    name: "Namma Thaan 😈",
    avatarUrl: "/avatars/namma.png",
    lastMessage: "Ipom than cls poitu Iruku",
    lastMessageSender: "Vishnu",
    lastMessageTime: "Yesterday",
    unreadCount: 0,
    isGroup: true,
  },
  {
    id: "14",
    name: "PrepInsta Prime 2026A19",
    avatarUrl: "/avatars/prepinsta.png",
    lastMessage: "LTIMindtree 2026 Hiring – Are You Ready? Confused...",
    lastMessageSender: "Mentor",
    lastMessageTime: "Yesterday",
    unreadCount: 21,
    isGroup: true,
  },
  {
    id: "15",
    name: "Family 💕",
    avatarUrl: "/avatars/family.png",
    lastMessage: "Dinner ready?",
    lastMessageSender: "Mom",
    lastMessageTime: "08:45",
    unreadCount: 2,
    isGroup: false,
  },
  {
    id: "16",
    name: "Besties 🫂",
    avatarUrl: "/avatars/besties.png",
    lastMessage: "Movie night tomorrow?",
    lastMessageSender: "Arjun",
    lastMessageTime: "Friday",
    unreadCount: 4,
    isGroup: true,
  },
  {
    id: "17",
    name: "Office Mates",
    avatarUrl: "/avatars/office.png",
    lastMessage: "Submit the report before EOD.",
    lastMessageSender: "Manager",
    lastMessageTime: "11:30",
    unreadCount: 6,
    isGroup: true,
  }
  
]);

  return (
    <div className="App">
      <Drawer/>
      <Chats chats={chats} handleChatContainerClick={handleChatContainerClick}/>
      <Message  id={id} chats={chats}/>
    </div>
  );
}

export default App;
