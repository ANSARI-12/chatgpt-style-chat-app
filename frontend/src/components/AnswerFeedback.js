import React, { useState } from 'react';

/**
 * AnswerFeedback Component
 * 
 * Provides Like/Dislike buttons for assistant responses.
 * Features:
 * - Toggleable feedback (click again to remove feedback)
 * - Mutual exclusivity (can't like and dislike at same time)
 * - Visual feedback with color changes
 * - Dark mode support
 * 
 * @param {string} messageId - ID of the message being rated
 * @param {function} onFeedback - Callback function when feedback is given/removed
 */
const AnswerFeedback = ({ messageId, onFeedback }) => {
  const [liked, setLiked] = useState(false);
  const [disliked, setDisliked] = useState(false);

  /**
   * Handle like button click
   * Toggles like state and clears dislike if active
   */
  const handleLike = () => {
    if (liked) {
      // Un-like if already liked
      setLiked(false);
      onFeedback && onFeedback(messageId, null);
    } else {
      // Like and clear any dislike
      setLiked(true);
      setDisliked(false);
      onFeedback && onFeedback(messageId, 'like');
    }
  };

  /**
   * Handle dislike button click
   * Toggles dislike state and clears like if active
   */
  const handleDislike = () => {
    if (disliked) {
      // Un-dislike if already disliked
      setDisliked(false);
      onFeedback && onFeedback(messageId, null);
    } else {
      // Dislike and clear any like
      setDisliked(true);
      setLiked(false);
      onFeedback && onFeedback(messageId, 'dislike');
    }
  };

  return (
    <div className="flex items-center gap-2 mt-2">
      <button
        onClick={handleLike}
        className={`p-1.5 rounded-md transition-colors ${
          liked
            ? 'bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-400'
            : 'hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400'
        }`}
        aria-label="Like"
      >
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path d="M2 10.5a1.5 1.5 0 113 0v6a1.5 1.5 0 01-3 0v-6zM6 10.333v5.834a2 2 0 001.106 1.79l.05.025A4 4 0 008.943 18h5.416a2 2 0 001.962-1.608l1.2-6A2 2 0 0015.56 8H12V4a2 2 0 00-2-2 1 1 0 00-1 1v.667a4 4 0 01-.8 2.4L6.8 7.933a4 4 0 00-.8 2.4z" />
        </svg>
      </button>
      <button
        onClick={handleDislike}
        className={`p-1.5 rounded-md transition-colors ${
          disliked
            ? 'bg-red-100 dark:bg-red-900 text-red-600 dark:text-red-400'
            : 'hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400'
        }`}
        aria-label="Dislike"
      >
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path d="M18 9.5a1.5 1.5 0 11-3 0v-6a1.5 1.5 0 013 0v6zM14 9.667v-5.834a2 2 0 00-1.106-1.79l-.05-.025A4 4 0 0011.057 2H5.64a2 2 0 00-1.962 1.608l-1.2 6A2 2 0 004.44 12H8v4a2 2 0 002 2 1 1 0 001-1v-.667a4 4 0 01.8-2.4l1.4-1.866a4 4 0 00.8-2.4z" />
        </svg>
      </button>
    </div>
  );
};

export default AnswerFeedback;

