# ChatGPT-Style Chat Application

A simplified ChatGPT-style application built with React, JavaScript, TailwindCSS, and Node.js (Express). The application features a responsive frontend with dark/light theme support and a backend API that serves mock data.

## 📋 Project Overview

This is a full-stack chat application that mimics ChatGPT's interface and functionality. Users can:

- **Start new conversations** - Create chat sessions with unique IDs
- **Ask questions** - Get structured responses with table data
- **View session history** - Access all past conversations from sidebar
- **Toggle themes** - Switch between light and dark mode
- **Provide feedback** - Like or dislike responses

### Tech Stack
- **Frontend**: React 18, JavaScript, TailwindCSS, React Router
- **Backend**: Node.js, Express.js
- **Data**: Mock JSON (no database required)
- **Styling**: TailwindCSS with dark mode support

### Key Features
- ✅ Responsive design (mobile & desktop)
- ✅ Session management with URL routing
- ✅ Dark/Light theme toggle
- ✅ Structured table responses
- ✅ Like/Dislike feedback system
- ✅ Collapsible sidebar navigation
- ✅ 10 predefined sample sessions

## Overview

This project demonstrates a full-stack chat application with:
- Modern React frontend with component-based architecture
- RESTful API backend using Express.js
- Responsive design that works on mobile and desktop
- Session-based conversation management
- Structured data display with table responses
- Dark/Light theme support

## Development Approach

This application was built with a focus on:
- **Clean Code**: Well-commented, modular components
- **User Experience**: Optimistic UI updates, loading states, smooth transitions
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Session Management**: URL-based routing for easy sharing and bookmarking

## Features

### Frontend
- ✅ Landing page with "New Chat" functionality
- ✅ Collapsible left sidebar with:
  - All sessions list
  - "New Chat" option
  - User info
- ✅ Chat interface with structured table responses
- ✅ Like/Dislike feedback buttons for each answer
- ✅ Dark/Light theme toggle
- ✅ Session management with URL-based routing
- ✅ Responsive design for mobile and desktop

### Backend
- ✅ RESTful API endpoints
- ✅ Mock data (no database required)
- ✅ Session management
- ✅ Structured table data responses

## Project Structure

```
chat-app-project/
├── backend/
│   ├── server.js          # Express server and API routes
│   ├── mockData.js        # Mock JSON data
│   └── package.json
└── frontend/
    ├── public/
    ├── src/
    │   ├── components/
    │   │   ├── Sidebar.js
    │   │   ├── ChatWindow.js
    │   │   ├── ChatInput.js
    │   │   ├── TableResponse.js
    │   │   ├── AnswerFeedback.js
    │   │   └── ThemeToggle.js
    │   ├── pages/
    │   │   └── LandingPage.js
    │   ├── App.js
    │   ├── index.js
    │   └── index.css
    ├── tailwind.config.js
    ├── postcss.config.js
    └── package.json
```

## Prerequisites

- Node.js (LTS version) installed on your machine
- npm or yarn package manager

## Installation & Setup

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Start the backend server:
```bash
npm start
```

The backend server will run on `http://localhost:5000`

### Frontend Setup

1. Open a new terminal and navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the frontend development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000` and automatically open in your browser.

## API Endpoints

### GET `/api/sessions`
Returns a list of all sessions with IDs and titles.

**Response:**
```json
{
  "sessions": [
    {
      "id": "session-1",
      "title": "Introduction to React",
      "createdAt": "2024-01-15T10:30:00Z"
    }
  ]
}
```

### GET `/api/new-chat`
Creates a new chat session and returns the session ID.

**Response:**
```json
{
  "sessionId": "session-5",
  "title": "New Chat 5",
  "createdAt": "2024-01-19T12:00:00Z"
}
```

### GET `/api/session/:id`
Returns the full conversation history for a specific session.

**Response:**
```json
{
  "sessionId": "session-1",
  "messages": [
    {
      "id": "msg-1",
      "role": "user",
      "content": "What is React?",
      "timestamp": "2024-01-15T10:30:00Z"
    },
    {
      "id": "msg-2",
      "role": "assistant",
      "content": "React is a JavaScript library...",
      "description": "...",
      "tableData": [...],
      "timestamp": "2024-01-15T10:30:15Z"
    }
  ]
}
```

### POST `/api/chat/:id`
Sends a message to a session and returns a structured response.

**Request Body:**
```json
{
  "question": "What is React?"
}
```

**Response:**
```json
{
  "userMessage": {
    "id": "msg-123",
    "role": "user",
    "content": "What is React?",
    "timestamp": "2024-01-19T12:00:00Z"
  },
  "assistantMessage": {
    "id": "msg-124",
    "role": "assistant",
    "content": "React is a JavaScript library...",
    "description": "...",
    "tableData": [
      {
        "concept": "Components",
        "description": "Reusable UI building blocks",
        "type": "Core Feature"
      }
    ],
    "timestamp": "2024-01-19T12:00:01Z"
  }
}
```

## Usage

1. **Start a New Chat:**
   - Click "New Chat" button on the landing page or in the sidebar
   - A new session will be created and you'll be redirected to the chat interface

2. **Ask Questions:**
   - Type your question in the input field
   - Press Enter or click the send button
   - The response will include structured table data

3. **View Session History:**
   - Click on any session in the sidebar to view its full conversation history

4. **Provide Feedback:**
   - Use the 👍 (Like) or 👎 (Dislike) buttons on assistant responses

5. **Toggle Theme:**
   - Click the theme toggle button in the top bar to switch between light and dark modes

6. **Mobile Navigation:**
   - Use the hamburger menu icon to open/close the sidebar on mobile devices

## Technologies Used

- **Frontend:**
  - React 18.2.0
  - React Router DOM 6.20.0
  - Tailwind CSS 3.3.6
  - JavaScript (ES6+)

- **Backend:**
  - Node.js
  - Express.js 4.18.2
  - CORS 2.8.5

## Development Notes

### Architecture Decisions

- **Backend Storage**: Uses in-memory storage for new sessions (data resets on server restart). This was chosen for simplicity as per assignment requirements - in production, would use a database.

- **Mock Data**: Predefined sessions in `backend/mockData.js` demonstrate the application's capabilities with sample conversations.

- **Theme Persistence**: Theme preference is saved in browser localStorage for user convenience.

- **Responsive Design**: Built with mobile-first approach, ensuring the application works seamlessly on mobile, tablet, and desktop devices.

### Key Features Implemented

1. **Optimistic UI Updates**: User messages appear immediately before server response arrives
2. **Auto-scrolling**: Chat automatically scrolls to latest messages
3. **Session History**: Full conversation history loads when switching between sessions
4. **Error Handling**: Graceful error handling with user feedback
5. **Loading States**: Visual feedback during API calls

### Code Quality

- All components include JSDoc comments explaining their purpose
- Functions are documented with their parameters and return values
- Error handling implemented throughout the application
- Clean separation of concerns (components, pages, API calls)

## Troubleshooting

- **Backend not connecting:** Ensure the backend server is running on port 5000
- **CORS errors:** Make sure the backend CORS middleware is properly configured
- **Theme not persisting:** Check browser localStorage support
- **Sessions not loading:** Verify the backend API is accessible at `http://localhost:5000`

## Future Improvements

- Add user authentication system
- Implement database for persistent storage
- Add real-time messaging with WebSockets
- Integrate actual AI/LLM for dynamic responses
- Add file upload functionality
- Implement search within conversations

## License

This project is created for educational/assignment purposes.

---

**Note**: This project uses mock data and is intended for demonstration purposes. For production use, replace mock data with actual database integration and implement proper authentication.

#   c h a t g p t - s t y l e - c h a t - a p p  
 