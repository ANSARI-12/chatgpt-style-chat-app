import React, { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import ChatInput from './ChatInput';
import TableResponse from './TableResponse';
import AnswerFeedback from './AnswerFeedback';

/**
 * ChatWindow Component
 * 
 * Main chat interface that displays:
 * - Conversation history for the current session
 * - User and assistant messages
 * - Structured table responses
 * - Like/Dislike feedback buttons
 * 
 * Features:
 * - Auto-scroll to latest message
 * - Optimistic UI updates (shows user message immediately)
 * - Loading states for better UX
 */
const ChatWindow = () => {
  const { sessionId } = useParams();
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingHistory, setLoadingHistory] = useState(true);
  const messagesEndRef = useRef(null); // Ref for auto-scrolling to bottom

  // Fetch conversation history when session ID changes
  useEffect(() => {
    if (sessionId) {
      fetchSessionHistory();
    }
    // Note: sessionId is the only dependency we need here
  }, [sessionId]);

  // Auto-scroll to bottom whenever messages array updates
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  /**
   * Smoothly scroll to the bottom of the chat
   * Uses ref to target the last message element
   */
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  /**
   * Fetch all messages for the current session
   * Loads full conversation history when user switches sessions
   */
  const fetchSessionHistory = async () => {
    try {
      setLoadingHistory(true);
      const response = await fetch(`http://localhost:5000/api/session/${sessionId}`);
      const data = await response.json();
      setMessages(data.messages || []);
    } catch (error) {
      console.error('Error fetching session history:', error);
      // TODO: Add error toast notification for better UX
      // Maybe use a toast library like react-toastify
    } finally {
      setLoadingHistory(false);
    }
  };

  /**
   * Handle sending a new message
   * Uses optimistic UI pattern - shows user message immediately,
   * then replaces with server response when received
   */
  const handleSendMessage = async (question) => {
    if (!question.trim()) return;

    // Create temporary user message for optimistic UI
    const userMessage = {
      id: `temp-${Date.now()}`,
      role: 'user',
      content: question,
      timestamp: new Date().toISOString()
    };

    // Optimistically add user message for instant feedback
    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const response = await fetch(`http://localhost:5000/api/chat/${sessionId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ question }),
      });

      const data = await response.json();
      
      // Replace temp message with actual server responses
      // This ensures we have proper IDs and timestamps
      setMessages((prev) => {
        const filtered = prev.filter((msg) => msg.id !== userMessage.id);
        return [...filtered, data.userMessage, data.assistantMessage];
      });
    } catch (error) {
      console.error('Error sending message:', error);
      // Remove user message on error to maintain consistency
      setMessages((prev) => prev.filter((msg) => msg.id !== userMessage.id));
      // Could show error message to user here
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Handle user feedback on assistant messages
   * Currently logs to console - could be extended to send to backend
   */
  const handleFeedback = (messageId, feedback) => {
    console.log(`Feedback for ${messageId}: ${feedback}`);
    // TODO: Implement feedback storage - maybe send to backend or save locally
    // This would be useful for improving responses
  };

  if (loadingHistory) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-gray-500 dark:text-gray-400">Loading conversation...</div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {messages.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-center text-gray-500 dark:text-gray-400">
              <p className="text-lg mb-2">Start a new conversation</p>
              <p className="text-sm">Ask a question to get started</p>
            </div>
          </div>
        ) : (
          messages.map((message) => (
            <div
              key={message.id}
              className={`flex gap-4 ${
                message.role === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              {message.role === 'assistant' && (
                <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center text-white font-semibold flex-shrink-0">
                  AI
                </div>
              )}
              <div
                className={`max-w-3xl rounded-lg p-4 ${
                  message.role === 'user'
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100'
                }`}
              >
                <p className="whitespace-pre-wrap">{message.content}</p>
                {message.role === 'assistant' && (
                  <>
                    <TableResponse
                      tableData={message.tableData}
                      description={message.description}
                    />
                    <AnswerFeedback
                      messageId={message.id}
                      onFeedback={handleFeedback}
                    />
                  </>
                )}
              </div>
              {message.role === 'user' && (
                <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white font-semibold flex-shrink-0">
                  U
                </div>
              )}
            </div>
          ))
        )}
        {isLoading && (
          <div className="flex gap-4 justify-start">
            <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center text-white font-semibold flex-shrink-0">
              AI
            </div>
            <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-4">
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
    </div>
  );
};

export default ChatWindow;

