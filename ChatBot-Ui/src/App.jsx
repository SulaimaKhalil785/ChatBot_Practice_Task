
import { useEffect, useRef, useState } from 'react';
import { io } from "socket.io-client";

const socket_instance = io("http://localhost:3000");

// Text ko ek line par lao - letters ke beech newlines join, baaki space
function normalizeBubbleText(text) {
  if (text == null) return "";
  if (Array.isArray(text)) return text.join("");
  let str = String(text);
  let prev;
  do {
    prev = str;
    str = str.replace(/([a-zA-Z0-9])\r?\n([a-zA-Z0-9])/g, "$1$2");
  } while (prev !== str);
  return str.replace(/\r?\n/g, " ").replace(/\s+/g, " ").trim();
}

function App() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([
    { text: "Assalam o Alaikum! Main aapka AI assistant hoon. Koi bhi sawal poochein! 👋", sender: "bot", time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }) }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const socketRef = useRef(null);
  const chatEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    socketRef.current = socket_instance;
    socketRef.current.on("bot-message", (msg) => {
      setIsTyping(false);
      setChat((prev) => [...prev, {
        text: msg,
        sender: "bot",
        time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
      }]);
    });
    return () => { socketRef.current.off("bot-message"); };
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chat, isTyping]);

  const sendMessage = () => {
    if (message.trim() === "") return;
    setChat((prev) => [...prev, {
      text: message,
      sender: "user",
      time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
    }]);
    setIsTyping(true);
    socketRef.current.emit("user-message", message);
    setMessage("");
    inputRef.current?.focus();
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
          background: #07070f;
          font-family: 'Sora', sans-serif;
          height: 100vh;
          overflow: hidden;
        }
        .bg-glow {
          position: fixed; top: -250px; left: 50%; transform: translateX(-50%);
          width: 700px; height: 700px;
          background: radial-gradient(circle, rgba(99,102,241,0.10) 0%, transparent 70%);
          pointer-events: none; z-index: 0;
        }
        .bg-glow2 {
          position: fixed; bottom: -200px; right: -100px;
          width: 500px; height: 500px;
          background: radial-gradient(circle, rgba(139,92,246,0.08) 0%, transparent 70%);
          pointer-events: none; z-index: 0;
        }
        .chat-wrapper {
          display: flex; flex-direction: column;
          height: 100vh; max-width: 800px;
          margin: 0 auto; position: relative; z-index: 1;
        }
        .chat-header {
          display: flex; align-items: center; gap: 14px;
          padding: 18px 28px;
          background: rgba(255,255,255,0.015);
          border-bottom: 1px solid rgba(255,255,255,0.06);
          backdrop-filter: blur(20px);
        }
        .avatar {
          width: 46px; height: 46px; border-radius: 14px;
          background: linear-gradient(135deg, #6366f1, #8b5cf6);
          display: flex; align-items: center; justify-content: center;
          font-size: 22px; box-shadow: 0 0 24px rgba(99,102,241,0.45); flex-shrink: 0;
        }
        .header-info h2 { font-size: 15px; font-weight: 600; color: #f0f0f8; letter-spacing: 0.2px; }
        .header-info span {
          font-size: 12px; color: #22c55e;
          display: flex; align-items: center; gap: 5px; margin-top: 3px;
        }
        .online-dot {
          width: 6px; height: 6px; background: #22c55e;
          border-radius: 50%; animation: pulse 2s infinite;
        }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.3} }
        .model-badge {
          margin-left: auto; font-size: 11px;
          font-family: 'JetBrains Mono', monospace;
          color: rgba(139,92,246,0.9);
          background: rgba(139,92,246,0.1);
          border: 1px solid rgba(139,92,246,0.2);
          padding: 5px 12px; border-radius: 20px; letter-spacing: 0.4px;
        }
        .messages-area {
          flex: 1; overflow-y: auto;
          padding: 28px 28px 16px;
          display: flex; flex-direction: column; gap: 2px;
          scrollbar-width: thin; scrollbar-color: rgba(99,102,241,0.2) transparent;
        }
        .messages-area::-webkit-scrollbar { width: 4px; }
        .messages-area::-webkit-scrollbar-thumb { background: rgba(99,102,241,0.2); border-radius: 10px; }
        .message-row { display: flex; flex-direction: column; margin-bottom: 12px; animation: fadeUp 0.3s ease; align-items: stretch; }
        @keyframes fadeUp { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }
        .message-row.user { align-items: flex-end; }
        .message-row.bot  { align-items: flex-start; }
        .bubble-wrap { display: flex; align-items: flex-end; gap: 9px; max-width: 100%; min-width: 0; }
        .message-row.user .bubble-wrap { flex-direction: row-reverse; }
        .bot-icon {
          width: 30px; height: 30px; border-radius: 10px;
          background: linear-gradient(135deg, #6366f1, #8b5cf6);
          display: flex; align-items: center; justify-content: center;
          font-size: 14px; flex-shrink: 0; box-shadow: 0 0 12px rgba(99,102,241,0.3);
        }
        .bubble {
          max-width: 95%; min-width: min(120ch, 95%);
          padding: 13px 17px; font-size: 14px; line-height: 1.7;
          white-space: normal; overflow-wrap: break-word; word-break: normal;
        }
        .bubble.user {
          max-width: 95%; min-width: min(120ch, 100%);
          background: linear-gradient(135deg, #6366f1 0%, #7c3aed 100%);
          color: #fff; border-radius: 20px 20px 5px 20px;
          box-shadow: 0 4px 22px rgba(99,102,241,0.35);
        }
        .bubble.bot {
          background: rgba(255,255,255,0.045); color: #dddde8;
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 20px 20px 20px 5px; backdrop-filter: blur(12px);
        }
        .msg-time {
          font-size: 10px; color: rgba(255,255,255,0.2);
          margin-top: 5px; padding: 0 6px;
          font-family: 'JetBrains Mono', monospace;
        }
        .message-row.user .msg-time { text-align: right; }
        .typing-row { display: flex; align-items: center; gap: 9px; margin-bottom: 12px; animation: fadeUp 0.3s ease; }
        .typing-bubble {
          background: rgba(255,255,255,0.045);
          border: 1px solid rgba(255,255,255,0.08);
          padding: 14px 18px; border-radius: 20px 20px 20px 5px;
          display: flex; gap: 5px; align-items: center;
        }
        .dot { width: 7px; height: 7px; background: rgba(99,102,241,0.75); border-radius: 50%; animation: bounce 1.2s infinite; }
        .dot:nth-child(2) { animation-delay: 0.2s; }
        .dot:nth-child(3) { animation-delay: 0.4s; }
        @keyframes bounce { 0%,80%,100%{transform:translateY(0);opacity:0.5} 40%{transform:translateY(-7px);opacity:1} }
        .input-area {
          padding: 16px 28px 28px;
          background: rgba(7,7,15,0.85);
          backdrop-filter: blur(20px);
          border-top: 1px solid rgba(255,255,255,0.05);
        }
        .input-box {
          display: flex; align-items: center; gap: 10px;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.09);
          border-radius: 24px; padding: 8px 8px 8px 20px;
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        .input-box:focus-within {
          border-color: rgba(99,102,241,0.45);
          box-shadow: 0 0 0 3px rgba(99,102,241,0.08);
        }
        .input-box input {
          flex: 1; background: transparent; border: none; outline: none;
          color: #e8e8f0; font-size: 14px;
          font-family: 'Sora', sans-serif; caret-color: #6366f1;
        }
        .input-box input::placeholder { color: rgba(255,255,255,0.22); }
        .send-btn {
          width: 40px; height: 40px; border-radius: 16px;
          background: linear-gradient(135deg, #6366f1, #7c3aed);
          border: none; color: white; font-size: 16px; cursor: pointer;
          display: flex; align-items: center; justify-content: center;
          transition: transform 0.15s, box-shadow 0.15s, opacity 0.15s;
          flex-shrink: 0; box-shadow: 0 4px 16px rgba(99,102,241,0.4);
        }
        .send-btn:hover { transform: scale(1.07); box-shadow: 0 6px 20px rgba(99,102,241,0.55); }
        .send-btn:active { transform: scale(0.95); }
        .send-btn:disabled { opacity: 0.4; cursor: not-allowed; transform: none; }
        .input-hint {
          text-align: center; font-size: 11px; color: rgba(255,255,255,0.15);
          margin-top: 10px; font-family: 'JetBrains Mono', monospace;
        }
      `}</style>

      <div className="bg-glow" />
      <div className="bg-glow2" />

      <div className="chat-wrapper">

        {/* Header */}
        <div className="chat-header">
          <div className="avatar">🤖</div>
          <div className="header-info">
            <h2>AI Assistant</h2>
            <span><span className="online-dot" /> Online — Ready to help</span>
          </div>
          <div className="model-badge">Gemini Flash</div>
        </div>

        {/* Messages */}
        <div className="messages-area">
          {chat.map((c, i) => (
            <div key={i} className={`message-row ${c.sender}`}>
              <div className="bubble-wrap">
                {c.sender === "bot" && <div className="bot-icon">✨</div>}
                <div className={`bubble ${c.sender}`}>{normalizeBubbleText(c.text)}</div>
   
              </div>
              <div className="msg-time">{c.time}</div>
            </div>
          ))} 

          {isTyping && (
            <div className="typing-row">
              <div className="bot-icon">✨</div>
              <div className="typing-bubble">
                <div className="dot" /><div className="dot" /><div className="dot" />
              </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Input */}
        <div className="input-area">
          <div className="input-box">
             <input
              ref={inputRef}
              placeholder="Apna sawal yahan likhein..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => { 
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault(); 
                  sendMessage(); 
                } 
              }}
            /> 
            <button className="send-btn" onClick={sendMessage} disabled={message.trim() === "" || isTyping}>
              ➤
            </button>
          </div>
          <div className="input-hint">Enter dabao ya button click karo &nbsp;•&nbsp; Powered by Gemini</div>
        </div>

      </div>
    </>
  );
}

export default App;