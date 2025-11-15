import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

/**
 * Sidebar Component
 * 
 * This component handles the left navigation panel which displays:
 * - List of all chat sessions
 * - New Chat button
 * - User profile information
 * 
 * Features:
 * - Collapsible on mobile devices
 * - Active session highlighting
 * - Auto-close on mobile after navigation
 */
const Sidebar = ({ isOpen, onToggle, theme }) => {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();

  // Load sessions list when sidebar first renders
  useEffect(() => {
    fetchSessions();
    // Empty dependency array means this runs once on mount
  }, []);

  /**
   * Fetch all chat sessions from the backend API
   * Called once when component loads to populate the sidebar
   */
  const fetchSessions = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/sessions');
      const data = await response.json();
      setSessions(data.sessions || []);
    } catch (error) {
      console.error('Error fetching sessions:', error);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Handle new chat creation
   * Creates a new session via API and navigates to it
   */
  const handleNewChat = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/new-chat');
      const data = await response.json();
      navigate(`/chat/${data.sessionId}`);
      // Close sidebar on mobile devices after navigation for better UX
      if (window.innerWidth < 768) {
        onToggle();
      }
    } catch (error) {
      console.error('Error creating new chat:', error);
      // TODO: Add error notification - could use toast or alert
    }
  };

  /**
   * Handle clicking on a session in the list
   * Navigates to that session's chat window
   */
  const handleSessionClick = (sessionId) => {
    navigate(`/chat/${sessionId}`);
    // Auto-close sidebar on mobile for cleaner mobile experience
    if (window.innerWidth < 768) {
      onToggle();
    }
  };

  /**
   * Check if a session is currently active (being viewed)
   * Used for styling the active session differently
   */
  const isActive = (sessionId) => {
    return location.pathname === `/chat/${sessionId}`;
  };

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={onToggle}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed md:static inset-y-0 left-0 z-50 w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-4 border-b border-gray-200 dark:border-gray-700">
            <button
              onClick={handleNewChat}
              className="w-full px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              New Chat
            </button>
          </div>

          {/* Sessions List */}
          <div className="flex-1 overflow-y-auto p-2">
            {loading ? (
              <div className="text-center text-gray-500 dark:text-gray-400 py-4">
                Loading sessions...
              </div>
            ) : sessions.length === 0 ? (
              <div className="text-center text-gray-500 dark:text-gray-400 py-4">
                No sessions yet
              </div>
            ) : (
              <div className="space-y-1">
                {sessions.map((session) => (
                  <button
                    key={session.id}
                    onClick={() => handleSessionClick(session.id)}
                    className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                      isActive(session.id)
                        ? 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300'
                        : 'hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M2 5a2 2 0 012-2h7a2 2 0 012 2v4a2 2 0 01-2 2H9l-3 3v-3H4a2 2 0 01-2-2V5z" />
                        <path d="M15 7v2a4 4 0 01-4 4H9.828l-1.766 1.767c.28.149.599.233.938.233h2l3 3v-3h2a2 2 0 002-2V9a2 2 0 00-2-2h-1z" />
                      </svg>
                      <span className="truncate text-sm">{session.title}</span>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* User Profile Section */}
          <div className="p-4 border-t border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-3">
              {/* User Avatar - using initials */}
              <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white font-semibold">
                S
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                  Sufiyan
                </p>
                <a
                  href="mailto:ansarishufiyan@gmail.com"
                  className="text-xs text-blue-500 dark:text-blue-400 hover:underline truncate block"
                  onClick={(e) => {
                    // Open in Gmail
                    e.preventDefault();
                    window.location.href = 'https://mail.google.com/mail/?view=cm&to=ansarishufiyan@gmail.com';
                  }}
                >
                  ansarishufiyan@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;

