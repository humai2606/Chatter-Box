function ChatHeader({ name }) {
  return (
    <header>
      <h2>{name || "Select a Chat"}</h2>
    </header>
  );
}

export default ChatHeader;
