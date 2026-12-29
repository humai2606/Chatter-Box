import { useState } from "react";
import Sidebar from "./Sidebar.jsx";
import ChatHeader from "./ChatHeader.jsx";
import MessageBubble from "./MessageBubble.jsx";

function Layout() {
  const [selectedChat, setSelectedChat] = useState(null);

  const chats = [
    {
      id: 1,
      name: "Aisha",
      lastMessage: "Hello!",
      time: "10:30 AM",
      messages: [
        { id: 1, text: "Hi Aisha!", sender: "sent", time: "10:25 AM" },
        { id: 2, text: "Hello!", sender: "received", time: "10:30 AM" },
        { id: 3, text: "How are you?", sender: "sent", time: "10:32 AM" },
      ],
    },
    {
      id: 2,
      name: "Rahul",
      lastMessage: "How are you?",
      time: "09:45 AM",
      messages: [
        { id: 1, text: "Good morning!", sender: "received", time: "09:40 AM" },
        { id: 2, text: "How are you?", sender: "received", time: "09:45 AM" },
        { id: 3, text: "Fine", sender: "sent", time: "10:30 AM" },
        { id: 4, text: "How are you?", sender: "sent", time: "10:32 AM" },
      ],
    },
    {
      id: 3,
      name: "Priya",
      lastMessage: "See you tomorrow",
      time: "08:30 AM",
      messages: [
        {
          id: 1,
          text: "can we meet tomorrow?",
          sender: "sent",
          time: "07:32 AM",
        },
        {
          id: 2,
          text: "See you tomorrow",
          sender: "received",
          time: "08:30 AM",
        },
      ],
    },
    {
      id: 4,
      name: "John",
      lastMessage: "Thank you!",
      time: "7:30 AM",
      messages: [
        {
          id: 1,
          text: "Happy Birthday John!",
          sender: "sent",
          time: "12:00 AM",
        },
        { id: 2, text: "Thank you!", sender: "received", time: "12:30 AM" },
      ],
    },
  ];

  return (
    <div
      style={{
        display: "flex",
        height: "100vh",
        width: "100%",
      }}
    >
      <Sidebar chats={chats} onSelectChat={setSelectedChat} />

      <main
        style={{
          flex: 1,
          padding: "15px",
          overflowY: "auto",
        }}
      >
        <ChatHeader name={selectedChat?.name} />

        {selectedChat ? (
          <section>
            {selectedChat.messages.map((message) => (
              <MessageBubble
                key={message.id}
                text={message.text}
                sender={message.sender}
                time={message.time}
              />
            ))}
          </section>
        ) : (
          <p>Select a conversation to view messages.</p>
        )}
      </main>
    </div>
  );
}

export default Layout;
