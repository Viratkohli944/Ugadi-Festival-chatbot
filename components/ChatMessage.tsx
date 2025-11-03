
import React from 'react';
import type { Message } from '../types';

interface ChatMessageProps {
  message: Message;
  isLoading?: boolean;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message, isLoading = false }) => {
  const isBot = message.sender === 'bot';

  const botBubble = "bg-white rounded-b-xl rounded-tr-xl shadow";
  const userBubble = "bg-amber-400 text-white rounded-b-xl rounded-tl-xl shadow";
  const alignment = isBot ? "justify-start" : "justify-end";
  const bubbleClasses = isBot ? botBubble : userBubble;

  const TypingIndicator = () => (
    <div className="flex items-center space-x-1 p-3">
      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
    </div>
  );

  return (
    <div className={`flex ${alignment} animate-fade-in`}>
      <div className="flex items-end max-w-lg md:max-w-xl space-x-2">
        {isBot && (
          <div className="flex-shrink-0 w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center text-white font-bold text-sm shadow">
            🌼
          </div>
        )}
        <div className={`${bubbleClasses}`}>
          {isLoading ? (
            <TypingIndicator />
          ) : (
            <p className="p-3 whitespace-pre-wrap leading-relaxed text-gray-800">{message.text}</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ChatMessage;
