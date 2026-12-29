function ChatListItem({ name, lastMessage, time, onClick }) {
  return (
    <div onClick={onClick}>
      <h3>{name}</h3>
      <p>{lastMessage}</p>
      <span>{time}</span>
    </div>
  );
}

export default ChatListItem;
