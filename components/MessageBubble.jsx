function MessageBubble({ text, sender, time }) {
  const isSent = sender === "sent";

  const bubbleStyle = {
    backgroundColor: isSent ? "#d1f7c4" : "#eeeeee",
    padding: "10px",
    margin: "10px",
    borderRadius: "10px",
    maxWidth: "60%",
    marginLeft: isSent ? "auto" : "10px",
    marginRight: isSent ? "10px" : "auto",
  };

  return (
    <div style={bubbleStyle}>
      <p>{text}</p>
      <small>{time}</small>
    </div>
  );
}

export default MessageBubble;
