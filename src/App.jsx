import "./App.css";

function App() {
  const chats = [
    {
      name: "Sophia Williams",
      message: "Hey! How are you?",
      time: "10:30 AM",
      avatar: "S",
      color: "#F8C8DC",
      unread: 2,
    },
    {
      name: "James Anderson",
      message: "Let's catch up soon!",
      time: "09:45 AM",
      avatar: "J",
      color: "#C9D9FF",
      unread: 0,
    },
    {
      name: "Emma Watson",
      message: "Thanks for your help!",
      time: "Yesterday",
      avatar: "E",
      color: "#D7C8FF",
      unread: 1,
    },
    {
      name: "Noah Smith",
      message: "See you tomorrow!",
      time: "Yesterday",
      avatar: "N",
      color: "#C8EBD9",
      unread: 0,
    },
    {
      name: "Olivia Brown",
      message: "That sounds great!",
      time: "Monday",
      avatar: "O",
      color: "#FFE0B8",
      unread: 0,
    },
  ];

  return (
    <div className="app-container">
      <aside className="sidebar">
        <div className="logo">
          <span className="logo-icon">✦</span> ChatterBox
        </div>

        <div className="profile">
          <div className="my-avatar">H</div>
          <div>
            <h4>My Profile</h4>
            <p>● Online</p>
          </div>
        </div>

        <div className="menu-title">MENU</div>
        <div className="menu active">
          💬 <span>All Chats</span>
        </div>
        <div className="menu">
          👥 <span>Contacts</span>
        </div>
        <div className="menu">
          ⭐ <span>Favorites</span>
        </div>
        <div className="menu">
          📁 <span>Archived</span>
        </div>

        <div className="menu-title">GENERAL</div>
        <div className="menu">
          ⚙️ <span>Settings</span>
        </div>
        <div className="menu">
          ❓ <span>Help & Support</span>
        </div>

        <div className="sidebar-bottom">
          <div className="help-card">
            <h4>Stay Connected!</h4>
            <p>Keep in touch with the people you love.</p>
          </div>
          <p className="version">ChatterBox v1.0</p>
        </div>
      </aside>

      <section className="chat-section">
        <div className="chat-header">
          <div>
            <h2>Messages</h2>
            <p>Your conversations in one place</p>
          </div>
          <button className="new-chat">+ New Chat</button>
        </div>

        <div className="search-box">
          <span>⌕</span>
          <input type="text" placeholder="Search conversations..." />
        </div>

        <div className="filter">
          <span className="selected">All</span>
          <span>Unread</span>
          <span>Groups</span>
        </div>

        <div className="chat-list">
          {chats.map((chat, index) => (
            <div className="chat-item" key={index}>
              <div className="chat-avatar" style={{ background: chat.color }}>
                {chat.avatar}
                <span className="online-dot"></span>
              </div>

              <div className="chat-details">
                <h4>{chat.name}</h4>
                <p>{chat.message}</p>
              </div>

              <div className="chat-meta">
                <small>{chat.time}</small>
                {chat.unread > 0 && (
                  <span className="unread">{chat.unread}</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <main className="welcome-section">
        <div className="top-bar">
          <span>Welcome to ChatterBox</span>
          <div className="top-icons">
            <span>🔔</span>
            <span>⚙️</span>
          </div>
        </div>

        <div className="welcome-content">
          <div className="welcome-art">
            <div className="bubble bubble-one">Hello!</div>
            <div className="big-chat-icon">💬</div>
            <div className="bubble bubble-two">Hey there!</div>
          </div>

          <h1>
            Conversations made <span>beautiful.</span>
          </h1>

          <p>
            Welcome to ChatterBox! Connect with your friends, share your
            thoughts and make every conversation special.
          </p>

          <button className="start-button">Start Chatting →</button>

          <div className="welcome-footer">
            Simple conversations. Meaningful connections.
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
