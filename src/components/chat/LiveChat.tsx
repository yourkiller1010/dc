import { useState, useEffect, useRef } from 'react';
import { MessageCircle, X, Send, Minimize2, Maximize2 } from 'lucide-react';
import { chatStore, type ChatMessage } from '@/data/store';

export default function LiveChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [userId, setUserId] = useState('');
  const [username, setUsername] = useState('');
  const [showUsernameInput, setShowUsernameInput] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize user
  useEffect(() => {
    let storedUserId = localStorage.getItem('killbyte_chat_userid');
    let storedUsername = localStorage.getItem('killbyte_chat_username');
    
    if (!storedUserId) {
      storedUserId = 'user_' + Math.random().toString(36).substr(2, 9);
      localStorage.setItem('killbyte_chat_userid', storedUserId);
    }
    
    setUserId(storedUserId);
    
    if (storedUsername) {
      setUsername(storedUsername);
    } else {
      setShowUsernameInput(true);
    }
  }, []);

  // Load messages
  useEffect(() => {
    if (userId) {
      const history = chatStore.getHistory(userId);
      setMessages(history);
      
      // Add welcome message if no history
      if (history.length === 0) {
        const welcomeMsg = chatStore.add({
          userId,
          username: 'System',
          message: 'Welcome to KillByte Support! How can we help you today?',
          type: 'system',
          read: true
        });
        setMessages([welcomeMsg]);
      }
    }
  }, [userId]);

  // Update unread count
  useEffect(() => {
    const count = chatStore.getUnreadCount();
    setUnreadCount(count);
  }, [messages]);

  // Scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Listen for new messages from other tabs
  useEffect(() => {
    const handleStorage = () => {
      if (userId) {
        const history = chatStore.getHistory(userId);
        setMessages(history);
      }
    };
    
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, [userId]);

  const handleSend = () => {
    if (!message.trim() || !userId) return;

    const newMessage = chatStore.add({
      userId,
      username: username || 'Guest',
      message: message.trim(),
      type: 'user',
      read: false
    });

    setMessages(prev => [...prev, newMessage]);
    setMessage('');

    // Simulate auto-reply for demo (in real app, this would come from Telegram bot)
    setTimeout(() => {
      const autoReply = chatStore.add({
        userId,
        username: 'Support',
        message: 'Thank you for your message. Our team will respond shortly. For immediate assistance, please contact @rankflood on Telegram.',
        type: 'admin',
        read: false
      });
      setMessages(prev => [...prev, autoReply]);
    }, 2000);
  };

  const handleSetUsername = (name: string) => {
    if (name.trim()) {
      setUsername(name.trim());
      localStorage.setItem('killbyte_chat_username', name.trim());
      setShowUsernameInput(false);
    }
  };

  const formatTime = (timestamp: number) => {
    return new Date(timestamp).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <div className="chat-widget">
      {/* Chat Window */}
      <div className={`chat-window glass-panel ${isOpen ? 'open' : ''}`}>
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-red-600 to-red-800 flex items-center justify-center">
              <MessageCircle className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-white">Live Support</h3>
              <div className="flex items-center gap-2">
                <div className="status-online" />
                <span className="text-xs text-gray-400">Online</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setIsMinimized(!isMinimized)}
              className="p-2 hover:bg-white/10 rounded-lg transition-colors"
            >
              {isMinimized ? <Maximize2 className="w-4 h-4 text-gray-400" /> : <Minimize2 className="w-4 h-4 text-gray-400" />}
            </button>
            <button 
              onClick={() => setIsOpen(false)}
              className="p-2 hover:bg-white/10 rounded-lg transition-colors"
            >
              <X className="w-4 h-4 text-gray-400" />
            </button>
          </div>
        </div>

        {/* Username Input */}
        {showUsernameInput && (
          <div className="p-4 border-b border-white/10">
            <p className="text-sm text-gray-400 mb-2">Enter your name to start chatting:</p>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Your name"
                className="admin-input flex-1"
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    handleSetUsername((e.target as HTMLInputElement).value);
                  }
                }}
              />
              <button 
                onClick={(e) => handleSetUsername((e.currentTarget.previousElementSibling as HTMLInputElement).value)}
                className="admin-btn"
              >
                Start
              </button>
            </div>
          </div>
        )}

        {/* Messages */}
        {!isMinimized && (
          <>
            <div className="flex-1 overflow-y-auto p-4 space-y-3" style={{ height: '320px' }}>
              {messages.map((msg) => (
                <div 
                  key={msg.id}
                  className={`chat-message ${msg.type}`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-medium opacity-70">
                      {msg.username}
                    </span>
                    <span className="text-xs opacity-50">
                      {formatTime(msg.timestamp)}
                    </span>
                  </div>
                  <div>{msg.message}</div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 border-t border-white/10">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Type your message..."
                  className="admin-input flex-1"
                  disabled={showUsernameInput}
                />
                <button 
                  onClick={handleSend}
                  disabled={!message.trim() || showUsernameInput}
                  className="admin-btn disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
              <p className="text-xs text-gray-500 mt-2 text-center">
                Or contact @rankflood on Telegram for faster response
              </p>
            </div>
          </>
        )}
      </div>

      {/* Chat Button */}
      <button 
        onClick={() => {
          setIsOpen(!isOpen);
          if (!isOpen && userId) {
            chatStore.markAsRead(userId);
            setUnreadCount(0);
          }
        }}
        className="chat-button"
      >
        <MessageCircle className="w-6 h-6 text-white" />
        {unreadCount > 0 && !isOpen && (
          <span className="notification-badge">{unreadCount}</span>
        )}
      </button>
    </div>
  );
}
