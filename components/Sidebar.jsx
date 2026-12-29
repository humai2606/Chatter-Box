import ChatListItem from "./ChatListItem";

function Sidebar({ chats, onSelectChat }) {
  return (
    <aside
      style={{
        width: "300px",
        minWidth: "300px",
        height: "100vh",
        padding: "15px",
        boxSizing: "border-box",
        overflowY: "auto",
      }}
    >
      <h2>Chatter-Box</h2>
      <h3>Messages</h3>

      {chats.map((chat) => (
        <ChatListItem
          key={chat.id}
          name={chat.name}
          lastMessage={chat.lastMessage}
          time={chat.time}
          onClick={() => onSelectChat(chat)}
        />
      ))}
    </aside>
  );
}

export default Sidebar;
