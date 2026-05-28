"use client";

import { useState, useRef, useEffect } from "react";

interface Message {
  id: number;
  text: string;
  sender: "user" | "bot";
  time: string;
}

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hello! 👋 I'm your Shortlet Assistant. How can I help you today?",
      sender: "bot",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [hasNotified, setHasNotified] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  // Proactive notification
  useEffect(() => {
    if (!isOpen && !hasNotified) {
      const timer = setTimeout(() => {
        setHasNotified(true);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [isOpen, hasNotified]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg: Message = {
      id: Date.now(),
      text: input,
      sender: "user",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    // Simulated Bot Response Logic
    setTimeout(() => {
      const botResponse = getBotResponse(input);
      const botMsg: Message = {
        id: Date.now() + 1,
        text: botResponse,
        sender: "bot",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 1500);
  };

  const getBotResponse = (text: string) => {
    const lower = text.toLowerCase();
    if (lower.includes("available")) {
      return "Yes, we have availability! Which dates are you interested in? You can use the 'Book Now' button or check specific property details.";
    }
    if (lower.includes("price") || lower.includes("cost")) {
      return "Our rates range from ₦85,000 to ₦250,000 per night depending on the location and apartment size. Which area are you looking at?";
    }
    if (lower.includes("location") || lower.includes("where")) {
      return "We have premium apartments in Lekki, Ikoyi, Victoria Island, and Ikeja GRA. All our locations are secure and easily accessible.";
    }
    if (lower.includes("book")) {
      return "You can book directly by clicking 'Book Now' on any property page. Our native booking system will confirm your reservation instantly.";
    }
    return "That's a great question! I'd recommend using our search filters to find the perfect apartment. Is there a specific amenity you're looking for?";
  };

  return (
    <div className="fixed bottom-4 right-4 md:bottom-8 md:right-8 z-[100] flex flex-col items-end max-w-[calc(100vw-2rem)]">
      {/* Chat Window */}
      {isOpen && (
        <div className="mb-4 md:mb-6 w-[calc(100vw-2rem)] md:w-[450px] h-[500px] md:h-[600px] max-h-[calc(100vh-120px)] md:max-h-[calc(100vh-160px)] glass-dark rounded-[2rem] md:rounded-[2.5rem] shadow-premium flex flex-col overflow-hidden animate-in slide-in-from-bottom-5 duration-500">
          {/* Header */}
          <div className="p-8 pb-6 flex items-center justify-between border-b border-white/10">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gold/20 rounded-2xl flex items-center justify-center border border-gold/30">
                <span className="text-gold text-2xl font-bold">S</span>
              </div>
              <div>
                <h4 className="font-bold text-lg text-white">Concierge</h4>
                <div className="flex items-center space-x-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.5)]"></span>
                  <p className="text-[10px] text-gold/60 uppercase font-bold tracking-widest">Always Online</p>
                </div>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="p-2 hover:bg-white/10 rounded-xl transition-colors text-white/40 hover:text-white"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
              </svg>
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] p-5 rounded-[1.5rem] text-[15px] leading-relaxed shadow-xl ${
                    msg.sender === "user"
                      ? "bg-gold text-white rounded-tr-none shadow-gold/20"
                      : "bg-white/5 backdrop-blur-md text-white/90 border border-white/10 rounded-tl-none font-medium"
                  }`}
                >
                  <p>{msg.text}</p>
                  <p className={`text-[9px] font-bold mt-2 uppercase tracking-tight opacity-40`}>
                    {msg.time}
                  </p>
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white/5 p-4 rounded-2xl rounded-tl-none border border-white/10">
                  <div className="flex space-x-1">
                    <div className="w-1.5 h-1.5 bg-gold rounded-full animate-bounce"></div>
                    <div className="w-1.5 h-1.5 bg-gold rounded-full animate-bounce [animation-delay:0.2s]"></div>
                    <div className="w-1.5 h-1.5 bg-gold rounded-full animate-bounce [animation-delay:0.4s]"></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-8 pt-4">
            <div className="flex items-center space-x-3 bg-white/5 p-3 rounded-2xl border border-white/10 focus-within:border-gold/50 focus-within:bg-white/10 transition-all group">
              <input
                type="text"
                placeholder="Type your message..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                className="flex-1 px-3 py-2 bg-transparent outline-none text-white text-sm placeholder:text-white/20"
              />
              <button
                onClick={handleSend}
                className="p-3 bg-gold text-white rounded-xl hover:scale-105 active:scale-95 transition-all shadow-gold"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                  <path d="M3.478 2.405a.75.75 0 00-.926.94l2.432 7.905H13.5a.75.75 0 010 1.5H4.984l-2.432 7.905a.75.75 0 00.926.94 60.519 60.519 0 0018.445-8.986.75.75 0 000-1.218A60.517 60.517 0 003.478 2.405z" />
                </svg>
              </button>
            </div>
            <p className="mt-4 text-[10px] text-center text-white/20 uppercase tracking-[0.2em] font-bold">
              Powered by Folda Concierge
            </p>
          </div>
        </div>
      )}

      {/* Chat Button Toggle */}
      <button
        onClick={() => { setIsOpen(!isOpen); setHasNotified(false); }}
        className={`w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center shadow-premium hover:scale-110 active:scale-95 transition-all relative group ${isOpen ? "bg-white text-navy" : "bg-navy text-gold"}`}
      >
        <div className={`absolute inset-0 bg-gold/20 rounded-full animate-ping group-hover:block hidden ${isOpen ? "hidden" : ""}`}></div>
        {isOpen ? (
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-8 h-8">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8">
            <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3h9m-9 3h9m-6.75-12.75h3.375c.621 0 1.125.504 1.125 1.125v17.25c0 .621-.504 1.125-1.125 1.125H6.375c-.621 0-1.125-.504-1.125-1.125V3.375c0-.621.504-1.125 1.125-1.125z" />
          </svg>
        )}
        
        {/* Proactive notification */}
        {hasNotified && !isOpen && (
          <div className="absolute bottom-24 right-0 glass-dark px-8 py-4 rounded-[1.5rem] shadow-premium w-72 text-sm font-bold text-white animate-bounce-slow border-gold/30">
            Need a luxury stay? <span className="text-gold">Chat with us!</span>
          </div>
        )}
      </button>
    </div>
  );
}
