import React from 'react';
import { useNavigate } from 'react-router-dom';

/**
 * LandingPage Component
 * 
 * The initial screen users see when they open the application.
 * Provides a welcome message and button to start a new conversation.
 * 
 * Design: Clean, centered layout with clear call-to-action
 */
const LandingPage = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = React.useState(false);

  /**
   * Handle starting a new chat session
   * Creates a new session via API and navigates to chat interface
   */
  const handleNewChat = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('http://localhost:5000/api/new-chat');
      const data = await response.json();
      navigate(`/chat/${data.sessionId}`);
    } catch (error) {
      console.error('Error creating new chat:', error);
      // Could add error notification here
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center h-full bg-gray-50 dark:bg-gray-900">
      <div className="text-center max-w-md mx-auto p-8">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Welcome to Chat Application
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          Start a new conversation to get started. Ask questions about web development 
          and receive structured responses with detailed information displayed in tables.
        </p>
        <button
          onClick={handleNewChat}
          disabled={isLoading}
          className="px-6 py-3 bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 text-white rounded-lg transition-colors font-medium flex items-center gap-2 mx-auto"
        >
          {isLoading ? (
            <>
              <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              Creating...
            </>
          ) : (
            <>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              New Chat
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default LandingPage;

