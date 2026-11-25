import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaComments,
  FaPaperPlane,
  FaPhoneAlt,
  FaEnvelope,
  FaTimes,
  FaRedo,
} from "react-icons/fa";
import { SITE_INFO } from "../../config/siteConfig";
import { QUICK_PROMPTS, getChatbotReply } from "../../data/chatbotKnowledge";
import "./ChatWidget.css";

function createInitialMessages() {
  return [
    {
      id: "welcome-1",
      sender: "bot",
      text:
        `Hi! Welcome to ${SITE_INFO.companyName}. Ask me about our services (SAP, Salesforce, Data Sciences, IoT, Cloud, AI, ML), open jobs, or helpline details.`,
      links: [
        { label: "Explore All Services", to: "/services" },
        { label: "Send Us a Message", to: "/contact#send-message" },
      ],
      followUps: QUICK_PROMPTS.slice(0, 4),
    },
  ];
}

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [messages, setMessages] = useState(createInitialMessages);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    const handleOpenEvent = () => setIsOpen(true);
    window.addEventListener("open-ssgi-chatbot", handleOpenEvent);
    return () => window.removeEventListener("open-ssgi-chatbot", handleOpenEvent);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      if (messagesEndRef.current && messagesEndRef.current.scrollIntoView) {
        messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
      }
      if (inputRef.current) {
        inputRef.current.focus();
      }
    }
  }, [isOpen, messages]);

  const sendQuery = (rawText) => {
    const trimmed = rawText.trim();
    if (!trimmed) return;

    const userMsg = {
      id: `user-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      sender: "user",
      text: trimmed,
    };

    const reply = getChatbotReply(trimmed);
    const botMsg = {
      id: `bot-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      sender: "bot",
      text: reply.text,
      links: reply.links || [],
      followUps: reply.followUps || [],
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInputValue("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendQuery(inputValue);
  };

  const handleReset = () => {
    setMessages(createInitialMessages());
    setInputValue("");
  };

  return (
    <div className="ssgi-chat-root">
      {isOpen && (
        <section
          className="ssgi-chat-window"
          role="dialog"
          aria-modal="false"
          aria-label="SSGI Analytics Support Assistant"
        >
          {/* Header */}
          <header className="ssgi-chat-header">
            <div>
              <h3>{SITE_INFO.companyName} Assistant</h3>
              <p>Website Help · Instant Service &amp; Helpline Info</p>
            </div>
            <div className="ssgi-chat-header-actions">
              <button
                type="button"
                className="ssgi-chat-icon-btn"
                onClick={handleReset}
                aria-label="Reset chat"
                title="Reset conversation"
              >
                <FaRedo />
              </button>
              <button
                type="button"
                className="ssgi-chat-icon-btn"
                onClick={() => setIsOpen(false)}
                aria-label="Close chat assistant"
                title="Close"
              >
                <FaTimes />
              </button>
            </div>
          </header>

          {/* Persistent Helpline Bar */}
          <div className="ssgi-helpline-bar">
            <a href={SITE_INFO.phoneHref} className="ssgi-helpline-chip">
              <FaPhoneAlt /> {SITE_INFO.phoneDisplay}
            </a>
            <a href={SITE_INFO.emailHref} className="ssgi-helpline-chip">
              <FaEnvelope /> {SITE_INFO.email}
            </a>
          </div>

          {/* Messages */}
          <div className="ssgi-chat-messages">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`ssgi-chat-bubble-row ${
                  msg.sender === "user" ? "user" : "bot"
                }`}
              >
                <div className={`ssgi-chat-bubble ${msg.sender}`}>
                  <p className="ssgi-chat-text">{msg.text}</p>

                  {msg.links && msg.links.length > 0 && (
                    <div className="ssgi-chat-links">
                      {msg.links.map((item, idx) =>
                        item.to ? (
                          <Link
                            key={idx}
                            to={item.to}
                            className="ssgi-chat-link-btn"
                          >
                            {item.label} →
                          </Link>
                        ) : (
                          <a
                            key={idx}
                            href={item.href}
                            target={
                              item.href && item.href.startsWith("http")
                                ? "_blank"
                                : undefined
                            }
                            rel={
                              item.href && item.href.startsWith("http")
                                ? "noopener noreferrer"
                                : undefined
                            }
                            className="ssgi-chat-link-btn external"
                          >
                            {item.label}
                          </a>
                        )
                      )}
                    </div>
                  )}

                  {msg.followUps && msg.followUps.length > 0 && (
                    <div className="ssgi-chat-chips">
                      {msg.followUps.map((chip) => (
                        <button
                          key={chip}
                          type="button"
                          className="ssgi-chat-chip"
                          onClick={() => sendQuery(chip)}
                        >
                          {chip}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form className="ssgi-chat-input-bar" onSubmit={handleSubmit}>
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask about services, SAP, Data Science, jobs, helpline..."
              aria-label="Ask SSGI Analytics Assistant"
              maxLength={300}
            />
            <button
              type="submit"
              aria-label="Send chat message"
              disabled={!inputValue.trim()}
            >
              <FaPaperPlane />
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        className="ssgi-chat-launcher"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={isOpen ? "Close help chatbot" : "Open help chatbot"}
      >
        {isOpen ? <FaTimes /> : <FaComments />}
        <span>{isOpen ? "Close Help" : "Help & Chatbot"}</span>
      </button>
    </div>
  );
}
