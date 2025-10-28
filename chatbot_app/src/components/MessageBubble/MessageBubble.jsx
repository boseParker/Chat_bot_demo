import React from "react";
import "./MessageBubble.css"; 

const splitText = (text, maxWords = 15) => {
  const words = text.split(" ");
  const chunks = [];
  for (let i = 0; i < words.length; i += maxWords) {
    chunks.push(words.slice(i, i + maxWords).join(" "));
  }
  return chunks;
};

function MessageBubble({ sender, text }) {
  const lines = splitText(text);
  return (
    <div className={`message-bubble ${sender}`}>
      {lines.map((line, index) => (
        <p key={index}>{line}</p>
      ))}
    </div>
  );
}

export default MessageBubble;
