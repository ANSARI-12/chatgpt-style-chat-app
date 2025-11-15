/**
 * Express Server for Chat Application
 * 
 * This server provides RESTful API endpoints for:
 * - Session management (create, list, retrieve)
 * - Chat message handling
 * - Mock data serving (no database required)
 * 
 * All data is stored in-memory and resets on server restart.
 */

const express = require('express');
const cors = require('cors');
const {
  generateSessions,
  sessionHistories,
  generateTableResponse,
  generateNewSessionId
} = require('./mockData');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware configuration
app.use(cors()); // Enable CORS for frontend requests
app.use(express.json()); // Parse JSON request bodies

// In-memory storage for newly created sessions
// NOTE: Data is lost on server restart - for assignment purposes only
// In production, this would be replaced with a database (MongoDB, PostgreSQL, etc.)
const newSessions = {};

// ==================== API Routes ====================

/**
 * GET /api/sessions
 * Returns a list of all chat sessions (both predefined and newly created)
 * Sessions are sorted by creation date (newest first)
 */
app.get('/api/sessions', (req, res) => {
  try {
    const allSessions = generateSessions();
    // Merge predefined sessions with newly created ones
    const additionalSessions = Object.keys(newSessions)
      .filter(id => !allSessions.find(s => s.id === id))
      .map(id => ({
        id,
        title: newSessions[id].title || `Chat ${id}`,
        createdAt: newSessions[id].createdAt || new Date().toISOString()
      }));
    
    // Sort by creation date, newest first
    const combinedSessions = [...allSessions, ...additionalSessions]
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    
    res.json({ sessions: combinedSessions });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch sessions' });
  }
});

/**
 * GET /api/new-chat
 * Creates a new chat session and returns its ID
 * The session is stored in memory until server restart
 */
app.get('/api/new-chat', (req, res) => {
  try {
    const sessionId = generateNewSessionId();
    const title = `New Chat ${sessionId.split('-')[1]}`;
    const createdAt = new Date().toISOString();
    
    // Initialize new session with empty messages array
    newSessions[sessionId] = {
      title,
      createdAt,
      messages: []
    };
    
    res.json({ 
      sessionId,
      title,
      createdAt
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create new chat' });
  }
});

/**
 * GET /api/session/:id
 * Returns the full conversation history for a specific session
 * Checks both new sessions (in-memory) and predefined mock sessions
 */
app.get('/api/session/:id', (req, res) => {
  try {
    const { id } = req.params;
    
    // Check if it's a newly created session
    if (newSessions[id]) {
      return res.json({ 
        sessionId: id,
        messages: newSessions[id].messages || []
      });
    }
    
    // Check if it's a predefined mock session
    if (sessionHistories[id]) {
      return res.json({
        sessionId: id,
        messages: sessionHistories[id]
      });
    }
    
    res.status(404).json({ error: 'Session not found' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch session history' });
  }
});

/**
 * POST /api/chat/:id
 * Handles sending a new message in a chat session
 * Generates a structured response with table data based on the question
 * Stores both user message and assistant response in the session
 */
app.post('/api/chat/:id', (req, res) => {
  try {
    const { id } = req.params;
    const { question } = req.body;
    
    // Basic validation - check if question exists
    if (!question || question.trim() === '') {
      return res.status(400).json({ error: 'Question is required' });
    }
    
    // Get response from mock data generator
    const response = generateTableResponse(question);
    
    // Build user message
    const userMessage = {
      id: `msg-${Date.now()}-user`,
      role: 'user',
      content: question,
      timestamp: new Date().toISOString()
    };
    
    // Build assistant response with structured data
    const assistantMessage = {
      id: `msg-${Date.now()}-assistant`,
      role: 'assistant',
      content: response.description,
      description: response.description,
      tableData: response.tableData, // This gets displayed in the table component
      timestamp: new Date().toISOString()
    };
    
    // Initialize session if it doesn't exist
    if (!newSessions[id]) {
      newSessions[id] = {
        title: question.length > 30 ? question.substring(0, 30) + '...' : question,
        createdAt: new Date().toISOString(),
        messages: []
      };
    }
    
    // Store both messages in the session
    newSessions[id].messages.push(userMessage, assistantMessage);
    
    // Update session title with first question if this is the first message
    if (newSessions[id].messages.length === 2) {
      newSessions[id].title = question.length > 30 ? question.substring(0, 30) + '...' : question;
    }
    
    res.json({
      userMessage,
      assistantMessage
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to process chat message' });
  }
});

/**
 * GET /api/health
 * Health check endpoint to verify server is running
 */
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

// Start the Express server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

