import React, { useEffect, useState, useRef } from "react";
import "./ChatBox.css";
import { sendMessage, getChats } from "../../services/api";
import MessageBubble from "../../components/MessageBubble/MessageBubble";
import Sidebar from "../../components/Sidebar/Sidebar";

const ChatBox = () => {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [user, setUser] = useState({ name: "User" });
  const messagesEndRef = useRef(null);

  useEffect(() => {
    fetchChats();
  }, []);

  const fetchChats = async () => {
    try {
      const data = await getChats();
      const sorted = data.reverse();
      setMessages(sorted);
    } catch (error) {
      console.error("Error fetching chats:", error);
    }
  };

  const handleSend = async () => {
    if (!input.trim()) return;
    try {
      const data = await sendMessage(input);
      setMessages([...messages, data]);
      setInput("");
      scrollToBottom();
    } catch (error) {
      console.error("Error sending message:", error);
    }
  };

  const scrollToBottom = () => {
    setTimeout(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <div className="chat-page">
      {/* Sidebar */}
      <Sidebar user={user} onLogout={handleLogout} />

      {/* Main Chat Area */}
      <div className="chat-container">
        <h2 className="chat-title">AI ChatBot</h2>

        <div className="messages">
          {messages.map((msg, index) => (
            <div key={index} className="chat-block">
              <MessageBubble sender="user" text={msg.message} />
              <MessageBubble sender="bot" text={msg.response} />
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        <div className="input_box">
          <input
            type="text"
            placeholder="Ask Something..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
          />
          <button onClick={handleSend}>Send</button>
        </div>
      </div>
    </div>
  );
};

export default ChatBox;
