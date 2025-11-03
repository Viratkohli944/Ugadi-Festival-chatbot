import React, { useState, useEffect, useRef, useCallback } from 'react';
import type { Chat } from '@google/genai';
import { startChat, sendMessageToBot } from './services/geminiService';
import type { Message } from './types';
import { MENU_OPTIONS } from './constants';
import Header from './components/Header';
import ChatMessage from './components/ChatMessage';
import ChatInput from './components/ChatInput';
import MenuButton from './components/MenuButton';
import HomePage from './components/HomePage'; // Import the new component

const App: React.FC = () => {
  const [isChatStarted, setIsChatStarted] = useState<boolean>(false); // New state
  const [chat, setChat] = useState<Chat | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const initChat = async () => {
      setIsLoading(true); // Show loading spinner while initializing
      try {
        const chatSession = await startChat();
        setChat(chatSession);
        setMessages([
          {
            id: 'initial-greeting',
            text: "Namaskara! 😊 Happy Ugadi! 🌼 How can I help you learn about Ugadi today?",
            sender: 'bot'
          }
        ]);
      } catch (error) {
        console.error("Failed to initialize chat:", error);
        setMessages([
          {
            id: 'error-message',
            text: "Sorry, I'm having trouble connecting. Please check your API key and refresh the page.",
            sender: 'bot'
          }
        ]);
      } finally {
        setIsLoading(false);
      }
    };
    
    if (isChatStarted && !chat) {
        initChat();
    }
  }, [isChatStarted, chat]); // Depend on isChatStarted

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSendMessage = useCallback(async (text: string) => {
    if (!chat || !text.trim()) return;

    const userMessage: Message = { id: Date.now().toString(), text, sender: 'user' };
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const botResponseText = await sendMessageToBot(chat, text);
      const botMessage: Message = { id: (Date.now() + 1).toString(), text: botResponseText, sender: 'bot' };
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error("Failed to send message:", error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: "I'm sorry, I encountered an error. Please try again.",
        sender: 'bot'
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  }, [chat]);
  
  const handleStartChat = () => {
      setIsChatStarted(true);
  };

  if (!isChatStarted) {
      return <HomePage onStartChat={handleStartChat} />;
  }
  
  // Display a loading/initialization screen before messages appear
  if (isLoading && messages.length === 0) {
    return (
       <div className="bg-gradient-to-br from-amber-100 via-orange-200 to-yellow-100 flex flex-col h-screen overflow-hidden items-center justify-center">
         <div className="flex items-center space-x-2 text-gray-600">
           <div className="w-4 h-4 bg-orange-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
           <div className="w-4 h-4 bg-orange-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
           <div className="w-4 h-4 bg-orange-400 rounded-full animate-bounce"></div>
           <span className="text-lg">Preparing the festivities...</span>
         </div>
       </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-amber-100 via-orange-200 to-yellow-100 flex flex-col h-screen overflow-hidden">
      <Header />
      <main ref={chatContainerRef} className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
        {messages.map((msg) => (
          <ChatMessage key={msg.id} message={msg} />
        ))}
        {isLoading && messages.length > 0 && <ChatMessage message={{id: 'loading', text: '...', sender: 'bot'}} isLoading={true} />}
      </main>
      <footer className="bg-white/50 backdrop-blur-sm border-t border-amber-200 p-4">
        <div className="max-w-3xl mx-auto">
          {messages.length <= 1 && !isLoading && (
            <div className="flex flex-wrap justify-center gap-2 mb-4">
              {MENU_OPTIONS.map((option) => (
                <MenuButton key={option} text={option} onClick={() => handleSendMessage(option)} />
              ))}
            </div>
          )}
          <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
        </div>
      </footer>
    </div>
  );
};

export default App;
