import React, { useState, useEffect, useRef } from 'react';
import { 
  Send,
  MessageCircle,
  Phone,
  Video,
  Paperclip,
  Smile,
  User,
  Bot,
  Clock,
  CheckCircle,
  AlertCircle,
  Minimize2,
  Maximize2,
  X
} from 'lucide-react';
import Card from '../../components/Card';

const LiveChat = () => {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [isConnected, setIsConnected] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [agentInfo, setAgentInfo] = useState(null);
  const [chatStatus, setChatStatus] = useState('waiting'); // waiting, connected, ended
  const [isMinimized, setIsMinimized] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    // Initialize chat with welcome message
    const welcomeMessage = {
      id: 1,
      type: 'system',
      content: 'Welcome to Nigeria APP Platform Support! Please wait while we connect you with an agent.',
      timestamp: new Date(),
      sender: 'System'
    };
    
    setMessages([welcomeMessage]);
    
    // Simulate connecting to agent after 3 seconds
    setTimeout(() => {
      connectToAgent();
    }, 3000);
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const connectToAgent = () => {
    const agent = {
      name: 'Sarah Johnson',
      avatar: '👩‍💼',
      status: 'online',
      department: 'Technical Support'
    };
    
    setAgentInfo(agent);
    setIsConnected(true);
    setChatStatus('connected');
    
    const connectionMessage = {
      id: Date.now(),
      type: 'system',
      content: `You are now connected to ${agent.name} from ${agent.department}. How can I help you today?`,
      timestamp: new Date(),
      sender: 'System'
    };
    
    setMessages(prev => [...prev, connectionMessage]);
    
    // Simulate initial agent message
    setTimeout(() => {
      const agentMessage = {
        id: Date.now() + 1,
        type: 'agent',
        content: 'Hello! I\'m Sarah from the technical support team. I\'m here to help you with any issues you\'re experiencing with the Nigeria APP Platform. Could you please describe the problem you\'re facing?',
        timestamp: new Date(),
        sender: agent.name
      };
      
      setMessages(prev => [...prev, agentMessage]);
    }, 1500);
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    
    if (!newMessage.trim() || !isConnected) return;
    
    const message = {
      id: Date.now(),
      type: 'user',
      content: newMessage.trim(),
      timestamp: new Date(),
      sender: 'You'
    };
    
    setMessages(prev => [...prev, message]);
    setNewMessage('');
    
    // Simulate agent typing and response
    setIsTyping(true);
    setTimeout(() => {
      simulateAgentResponse(message.content);
    }, 2000 + Math.random() * 2000);
  };

  const simulateAgentResponse = (userMessage) => {
    setIsTyping(false);
    
    // Simple response logic based on keywords
    let response = '';
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('invoice') || lowerMessage.includes('billing')) {
      response = 'I understand you\'re having issues with invoicing. Let me help you with that. Could you please provide your invoice number or describe the specific problem you\'re encountering?';
    } else if (lowerMessage.includes('login') || lowerMessage.includes('access')) {
      response = 'I see you\'re having trouble with account access. Let\'s troubleshoot this step by step. Are you receiving any specific error messages when trying to log in?';
    } else if (lowerMessage.includes('tax') || lowerMessage.includes('computation')) {
      response = 'Tax computation issues can be complex. I\'d be happy to help you resolve this. Could you tell me which specific tax type you\'re having trouble with - VAT, WHT, or others?';
    } else if (lowerMessage.includes('slow') || lowerMessage.includes('performance')) {
      response = 'Performance issues can be frustrating. Let me check if there are any known issues and help optimize your experience. What specific actions are running slowly for you?';
    } else {
      response = 'Thank you for that information. I\'m looking into your issue now. Could you provide any additional details that might help me assist you better?';
    }
    
    const agentMessage = {
      id: Date.now(),
      type: 'agent',
      content: response,
      timestamp: new Date(),
      sender: agentInfo.name
    };
    
    setMessages(prev => [...prev, agentMessage]);
  };

  const quickResponses = [
    'I need help with invoicing',
    'Login issues',
    'Tax computation problem',
    'System is running slow',
    'How do I export data?',
    'Compliance question'
  ];

  const handleQuickResponse = (response) => {
    setNewMessage(response);
  };

  const endChat = () => {
    setChatStatus('ended');
    const endMessage = {
      id: Date.now(),
      type: 'system',
      content: 'Chat session ended. Thank you for contacting Nigeria APP Platform Support. Please rate your experience.',
      timestamp: new Date(),
      sender: 'System'
    };
    
    setMessages(prev => [...prev, endMessage]);
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getMessageIcon = (type) => {
    switch (type) {
      case 'agent':
        return agentInfo?.avatar || '👤';
      case 'user':
        return '👤';
      case 'system':
        return '🤖';
      default:
        return '💬';
    }
  };

  if (isMinimized) {
    return (
      <div className="fixed bottom-4 right-4 z-50">
        <button
          onClick={() => setIsMinimized(false)}
          className="bg-primary-600 text-white p-3 rounded-full shadow-lg hover:bg-primary-700 transition-colors"
        >
          <MessageCircle className="w-6 h-6" />
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
            Live Chat Support
          </h1>
          <p className="text-neutral-600 dark:text-neutral-400">
            Real-time assistance from our support team
          </p>
        </div>
        
        <div className="flex gap-3">
          <button
            onClick={() => setIsMinimized(true)}
            className="btn-secondary flex items-center gap-2"
          >
            <Minimize2 className="w-4 h-4" />
            Minimize
          </button>
          
          {chatStatus === 'connected' && (
            <button
              onClick={endChat}
              className="btn-danger flex items-center gap-2"
            >
              <X className="w-4 h-4" />
              End Chat
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Chat Window */}
        <div className="lg:col-span-3">
          <Card className="h-[600px] flex flex-col">
            {/* Chat Header */}
            <div className="p-4 border-b border-neutral-200 dark:border-neutral-700">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center text-white">
                      {isConnected ? agentInfo?.avatar : '🤖'}
                    </div>
                    <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${
                      isConnected ? 'bg-green-500' : 'bg-yellow-500'
                    }`} />
                  </div>
                  
                  <div>
                    <h3 className="font-semibold text-neutral-900 dark:text-neutral-100">
                      {isConnected ? agentInfo?.name : 'Connecting...'}
                    </h3>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400">
                      {isConnected ? agentInfo?.department : 'Please wait'}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    chatStatus === 'connected' ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300' :
                    chatStatus === 'waiting' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300' :
                    'bg-neutral-100 text-neutral-800 dark:bg-neutral-800 dark:text-neutral-200'
                  }`}>
                    {chatStatus === 'connected' ? 'Connected' :
                     chatStatus === 'waiting' ? 'Connecting' : 'Ended'}
                  </span>
                  
                  {isConnected && (
                    <div className="flex gap-1">
                      <button className="p-2 text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100">
                        <Phone className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100">
                        <Video className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`flex items-start gap-3 max-w-xs lg:max-w-md ${
                    message.type === 'user' ? 'flex-row-reverse' : 'flex-row'
                  }`}>
                    <div className="flex-shrink-0 text-2xl">
                      {getMessageIcon(message.type)}
                    </div>
                    
                    <div className={`rounded-lg p-3 ${
                      message.type === 'user' 
                        ? 'bg-primary-600 text-white' 
                        : message.type === 'system'
                        ? 'bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100'
                        : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100'
                    }`}>
                      <p className="text-sm">{message.content}</p>
                      <p className={`text-xs mt-1 ${
                        message.type === 'user' ? 'text-primary-100' : 'text-neutral-500 dark:text-neutral-400'
                      }`}>
                        {formatTime(message.timestamp)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
              
              {isTyping && (
                <div className="flex justify-start">
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 text-2xl">
                      {agentInfo?.avatar || '👤'}
                    </div>
                    <div className="bg-neutral-100 dark:bg-neutral-800 rounded-lg p-3">
                      <div className="flex gap-1">
                        <div className="w-2 h-2 bg-neutral-400 rounded-full animate-bounce" />
                        <div className="w-2 h-2 bg-neutral-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                        <div className="w-2 h-2 bg-neutral-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                      </div>
                    </div>
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Responses */}
            {isConnected && messages.length <= 3 && (
              <div className="p-4 border-t border-neutral-200 dark:border-neutral-700">
                <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-2">
                  Quick responses:
                </p>
                <div className="flex flex-wrap gap-2">
                  {quickResponses.map((response) => (
                    <button
                      key={response}
                      onClick={() => handleQuickResponse(response)}
                      className="px-3 py-1 bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100 rounded-full text-sm hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors"
                    >
                      {response}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Message Input */}
            {chatStatus !== 'ended' && (
              <div className="p-4 border-t border-neutral-200 dark:border-neutral-700">
                <form onSubmit={handleSendMessage} className="flex gap-2">
                  <div className="flex-1 relative">
                    <input
                      type="text"
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      placeholder={isConnected ? "Type your message..." : "Please wait for connection..."}
                      disabled={!isConnected}
                      className="input-primary pr-20"
                    />
                    <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex gap-1">
                      <button
                        type="button"
                        className="p-1 text-neutral-400 hover:text-neutral-600"
                      >
                        <Paperclip className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        className="p-1 text-neutral-400 hover:text-neutral-600"
                      >
                        <Smile className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <button
                    type="submit"
                    disabled={!newMessage.trim() || !isConnected}
                    className="btn-primary px-4 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </div>
            )}
          </Card>
        </div>

        {/* Chat Info Sidebar */}
        <div className="space-y-6">
          {/* Agent Info */}
          {isConnected && agentInfo && (
            <Card className="p-4">
              <h3 className="font-semibold text-neutral-900 dark:text-neutral-100 mb-3">
                Your Support Agent
              </h3>
              
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center text-white text-xl">
                  {agentInfo.avatar}
                </div>
                <div>
                  <div className="font-medium text-neutral-900 dark:text-neutral-100">
                    {agentInfo.name}
                  </div>
                  <div className="text-sm text-neutral-600 dark:text-neutral-400">
                    {agentInfo.department}
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-2 text-sm text-green-600 dark:text-green-400">
                <CheckCircle className="w-4 h-4" />
                Online and ready to help
              </div>
            </Card>
          )}

          {/* Chat Guidelines */}
          <Card className="p-4">
            <h3 className="font-semibold text-neutral-900 dark:text-neutral-100 mb-3">
              Chat Guidelines
            </h3>
            
            <div className="space-y-3 text-sm text-neutral-600 dark:text-neutral-400">
              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 mt-0.5 text-blue-600" />
                <div>
                  <div className="font-medium text-neutral-900 dark:text-neutral-100">Response Times</div>
                  <div>Typically within 2-3 minutes</div>
                </div>
              </div>
              
              <div className="flex items-start gap-2">
                <AlertCircle className="w-4 h-4 mt-0.5 text-yellow-600" />
                <div>
                  <div className="font-medium text-neutral-900 dark:text-neutral-100">Security Notice</div>
                  <div>Never share passwords or sensitive data</div>
                </div>
              </div>
              
              <div className="flex items-start gap-2">
                <MessageCircle className="w-4 h-4 mt-0.5 text-green-600" />
                <div>
                  <div className="font-medium text-neutral-900 dark:text-neutral-100">Best Practices</div>
                  <div>Be specific about your issue for faster resolution</div>
                </div>
              </div>
            </div>
          </Card>

          {/* Chat Transcript */}
          <Card className="p-4">
            <h3 className="font-semibold text-neutral-900 dark:text-neutral-100 mb-3">
              Chat Options
            </h3>
            
            <div className="space-y-2">
              <button className="w-full btn-secondary text-sm">
                Download Transcript
              </button>
              <button className="w-full btn-secondary text-sm">
                Email Conversation
              </button>
              <button className="w-full btn-secondary text-sm">
                Rate This Chat
              </button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default LiveChat;