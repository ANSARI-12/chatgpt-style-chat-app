/**
 * Mock Data Module
 * 
 * This module contains all the mock/sample data for the chat application.
 * In a production environment, this would be replaced with a database.
 * 
 * Contains:
 * - Sample chat sessions
 * - Predefined conversation histories
 * - Response generation logic based on user questions
 */

// Generate mock sessions with IDs and titles
// These are sample sessions that appear in the sidebar
const generateSessions = () => {
  return [
    { id: 'session-1', title: 'Introduction to React', createdAt: '2024-01-15T10:30:00Z' },
    { id: 'session-2', title: 'JavaScript Best Practices', createdAt: '2024-01-16T14:20:00Z' },
    { id: 'session-3', title: 'Node.js Express Setup', createdAt: '2024-01-17T09:15:00Z' },
    { id: 'session-4', title: 'Tailwind CSS Styling', createdAt: '2024-01-18T16:45:00Z' },
    { id: 'session-5', title: 'React Hooks Explained', createdAt: '2024-01-19T11:00:00Z' },
    { id: 'session-6', title: 'Async/Await in JavaScript', createdAt: '2024-01-20T13:30:00Z' },
    { id: 'session-7', title: 'REST API Design', createdAt: '2024-01-21T09:45:00Z' },
    { id: 'session-8', title: 'CSS Grid vs Flexbox', createdAt: '2024-01-22T15:20:00Z' },
    { id: 'session-9', title: 'MongoDB Basics', createdAt: '2024-01-23T10:15:00Z' },
    { id: 'session-10', title: 'Git Commands Guide', createdAt: '2024-01-24T14:00:00Z' },
  ];
};

// Mock conversation history for each session
const sessionHistories = {
  'session-1': [
    {
      id: 'msg-1',
      role: 'user',
      content: 'What is React?',
      timestamp: '2024-01-15T10:30:00Z'
    },
    {
      id: 'msg-2',
      role: 'assistant',
      content: 'React is a JavaScript library for building user interfaces.',
      description: 'React allows developers to create reusable UI components and manage application state efficiently.',
      tableData: [
        { feature: 'Component-Based', description: 'Build encapsulated components' },
        { feature: 'Virtual DOM', description: 'Efficient rendering and updates' },
        { feature: 'Unidirectional Data Flow', description: 'Predictable state management' }
      ],
      timestamp: '2024-01-15T10:30:15Z'
    }
  ],
  'session-2': [
    {
      id: 'msg-3',
      role: 'user',
      content: 'What are JavaScript best practices?',
      timestamp: '2024-01-16T14:20:00Z'
    },
    {
      id: 'msg-4',
      role: 'assistant',
      content: 'Here are some key JavaScript best practices:',
      description: 'Following best practices helps write maintainable and efficient code.',
      tableData: [
        { practice: 'Use const/let', description: 'Avoid var, prefer const and let' },
        { practice: 'Arrow Functions', description: 'Use for cleaner syntax' },
        { practice: 'Template Literals', description: 'Use backticks for strings' },
        { practice: 'Destructuring', description: 'Extract values from objects/arrays' }
      ],
      timestamp: '2024-01-16T14:20:20Z'
    }
  ],
  'session-3': [
    {
      id: 'msg-5',
      role: 'user',
      content: 'How to set up Express server?',
      timestamp: '2024-01-17T09:15:00Z'
    },
    {
      id: 'msg-6',
      role: 'assistant',
      content: 'Express.js setup involves several steps:',
      description: 'Express is a minimal web framework for Node.js that simplifies server creation.',
      tableData: [
        { step: 'Install Express', description: 'npm install express' },
        { step: 'Create server.js', description: 'Set up basic server file' },
        { step: 'Define Routes', description: 'Use app.get(), app.post(), etc.' },
        { step: 'Start Server', description: 'Listen on a port (e.g., 3000)' }
      ],
      timestamp: '2024-01-17T09:15:30Z'
    }
  ],
  'session-4': [
    {
      id: 'msg-7',
      role: 'user',
      content: 'How to use Tailwind CSS?',
      timestamp: '2024-01-18T16:45:00Z'
    },
    {
      id: 'msg-8',
      role: 'assistant',
      content: 'Tailwind CSS is a utility-first CSS framework:',
      description: 'Tailwind provides low-level utility classes to build custom designs quickly.',
      tableData: [
        { utility: 'Spacing', description: 'p-4, m-2, gap-3 for padding/margin' },
        { utility: 'Colors', description: 'bg-blue-500, text-white' },
        { utility: 'Flexbox', description: 'flex, items-center, justify-between' },
        { utility: 'Responsive', description: 'md:, lg: prefixes for breakpoints' }
      ],
      timestamp: '2024-01-18T16:45:25Z'
    }
  ],
  'session-5': [
    {
      id: 'msg-9',
      role: 'user',
      content: 'What are React Hooks?',
      timestamp: '2024-01-19T11:00:00Z'
    },
    {
      id: 'msg-10',
      role: 'assistant',
      content: 'React Hooks are functions that let you use state and other React features in functional components:',
      description: 'Hooks were introduced in React 16.8 to allow functional components to use state and lifecycle methods.',
      tableData: [
        { hook: 'useState', description: 'Manage component state', usage: 'const [state, setState] = useState(initial)' },
        { hook: 'useEffect', description: 'Handle side effects', usage: 'useEffect(() => {}, [deps])' },
        { hook: 'useContext', description: 'Access context values', usage: 'const value = useContext(MyContext)' },
        { hook: 'useRef', description: 'Create mutable references', usage: 'const ref = useRef(initialValue)' }
      ],
      timestamp: '2024-01-19T11:00:20Z'
    }
  ],
  'session-6': [
    {
      id: 'msg-11',
      role: 'user',
      content: 'Explain Async/Await in JavaScript',
      timestamp: '2024-01-20T13:30:00Z'
    },
    {
      id: 'msg-12',
      role: 'assistant',
      content: 'Async/await is a modern way to handle asynchronous operations in JavaScript:',
      description: 'Async/await provides a cleaner syntax for working with promises, making asynchronous code look more synchronous.',
      tableData: [
        { concept: 'async function', description: 'Function that returns a promise', example: 'async function fetchData() {}' },
        { concept: 'await', description: 'Wait for promise to resolve', example: 'const data = await fetch(url)' },
        { concept: 'Error Handling', description: 'Use try/catch blocks', example: 'try { await operation() } catch (e) {}' },
        { concept: 'Parallel Execution', description: 'Use Promise.all()', example: 'await Promise.all([promise1, promise2])' }
      ],
      timestamp: '2024-01-20T13:30:25Z'
    }
  ],
  'session-7': [
    {
      id: 'msg-13',
      role: 'user',
      content: 'How to design REST APIs?',
      timestamp: '2024-01-21T09:45:00Z'
    },
    {
      id: 'msg-14',
      role: 'assistant',
      content: 'REST API design follows specific principles and conventions:',
      description: 'REST (Representational State Transfer) APIs use HTTP methods and follow stateless, resource-based architecture.',
      tableData: [
        { method: 'GET', description: 'Retrieve data', usage: 'Fetch resources' },
        { method: 'POST', description: 'Create new resource', usage: 'Add new data' },
        { method: 'PUT', description: 'Update entire resource', usage: 'Replace resource' },
        { method: 'PATCH', description: 'Partial update', usage: 'Modify specific fields' },
        { method: 'DELETE', description: 'Remove resource', usage: 'Delete data' }
      ],
      timestamp: '2024-01-21T09:45:20Z'
    }
  ],
  'session-8': [
    {
      id: 'msg-15',
      role: 'user',
      content: 'CSS Grid vs Flexbox - when to use which?',
      timestamp: '2024-01-22T15:20:00Z'
    },
    {
      id: 'msg-16',
      role: 'assistant',
      content: 'CSS Grid and Flexbox serve different purposes in layout design:',
      description: 'Grid is for 2D layouts (rows and columns), while Flexbox is for 1D layouts (either row or column).',
      tableData: [
        { feature: 'CSS Grid', description: '2D layout system', use: 'Complex layouts, page structure' },
        { feature: 'Flexbox', description: '1D layout system', use: 'Component alignment, spacing' },
        { feature: 'Grid Use Cases', description: 'Full page layouts, card grids', example: 'display: grid' },
        { feature: 'Flexbox Use Cases', description: 'Navigation bars, centering content', example: 'display: flex' }
      ],
      timestamp: '2024-01-22T15:20:20Z'
    }
  ],
  'session-9': [
    {
      id: 'msg-17',
      role: 'user',
      content: 'What is MongoDB?',
      timestamp: '2024-01-23T10:15:00Z'
    },
    {
      id: 'msg-18',
      role: 'assistant',
      content: 'MongoDB is a NoSQL document database:',
      description: 'MongoDB stores data in flexible, JSON-like documents, making data integration easier.',
      tableData: [
        { concept: 'Document', description: 'Basic unit of data', structure: 'BSON format (JSON-like)' },
        { concept: 'Collection', description: 'Group of documents', equivalent: 'Table in SQL' },
        { concept: 'Database', description: 'Container for collections', example: 'myApp database' },
        { concept: 'Querying', description: 'Find documents', method: 'db.collection.find({})' },
        { concept: 'Indexing', description: 'Improve query performance', usage: 'Create indexes on fields' }
      ],
      timestamp: '2024-01-23T10:15:20Z'
    }
  ],
  'session-10': [
    {
      id: 'msg-19',
      role: 'user',
      content: 'Essential Git commands?',
      timestamp: '2024-01-24T14:00:00Z'
    },
    {
      id: 'msg-20',
      role: 'assistant',
      content: 'Here are essential Git commands for version control:',
      description: 'Git is a distributed version control system for tracking changes in source code.',
      tableData: [
        { command: 'git init', description: 'Initialize repository', usage: 'Start new repo' },
        { command: 'git clone', description: 'Copy repository', usage: 'git clone <url>' },
        { command: 'git add', description: 'Stage changes', usage: 'git add . or git add <file>' },
        { command: 'git commit', description: 'Save changes', usage: 'git commit -m "message"' },
        { command: 'git push', description: 'Upload to remote', usage: 'git push origin main' },
        { command: 'git pull', description: 'Download changes', usage: 'git pull origin main' },
        { command: 'git branch', description: 'Manage branches', usage: 'git branch or git branch <name>' }
      ],
      timestamp: '2024-01-24T14:00:20Z'
    }
  ]
};

/**
 * Generate mock table data based on user's question
 * 
 * This function analyzes the question and returns structured data
 * in a format suitable for tabular display. It uses keyword matching
 * to determine which type of response to return.
 * 
 * @param {string} question - The user's question
 * @returns {object} Object containing description and tableData array
 */
const generateTableResponse = (question) => {
  // Convert to lowercase for case-insensitive matching
  const lowerQuestion = question.toLowerCase().trim();
  
  // Handle greeting responses first - these don't need table data
  const cleanQuestion = lowerQuestion.replace(/[.,!?]/g, '').trim();
  const greetingPatterns = ['hii', 'hi', 'hello', 'hey', 'hey there', 'hi there', 'hello there'];
  
  // Check if it's a simple greeting
  const isExactGreeting = greetingPatterns.some(pattern => cleanQuestion === pattern);
  const startsWithGreeting = greetingPatterns.some(pattern => 
    cleanQuestion === pattern || cleanQuestion.startsWith(pattern + ' ')
  );
  
  // Return simple hello response for greetings
  if (isExactGreeting || startsWithGreeting || /^(hi|hello|hey|hii)[\s!?.,]*$/i.test(lowerQuestion)) {
    return {
      description: 'Hello',
      tableData: [] // Greetings don't need structured data
    };
  }
  
  // Normalize question for keyword matching (remove punctuation)
  const normalizedQuestion = lowerQuestion.replace(/[.,!?]/g, '');
  
  // Handle MongoDB/database questions
  if (normalizedQuestion.includes('mongodb') || normalizedQuestion.includes('mongo') || 
      (normalizedQuestion.includes('database') && normalizedQuestion.includes('nosql'))) {
    return {
      description: 'MongoDB is a NoSQL document database that stores data in flexible, JSON-like documents.',
      tableData: [
        { concept: 'Document', description: 'Basic unit of data', structure: 'BSON format (JSON-like)' },
        { concept: 'Collection', description: 'Group of documents', equivalent: 'Table in SQL' },
        { concept: 'Database', description: 'Container for collections', example: 'myApp database' },
        { concept: 'Querying', description: 'Find documents', method: 'db.collection.find({})' },
        { concept: 'Indexing', description: 'Improve query performance', usage: 'Create indexes on fields' }
      ]
    };
  }
  
  // Check for REST API questions
  if (normalizedQuestion.includes('rest') || normalizedQuestion.includes('restful') || 
      (normalizedQuestion.includes('api') && (normalizedQuestion.includes('design') || 
       normalizedQuestion.includes('how') || normalizedQuestion.includes('what')))) {
    return {
      description: 'REST API design follows specific principles and conventions using HTTP methods.',
      tableData: [
        { method: 'GET', description: 'Retrieve data', usage: 'Fetch resources' },
        { method: 'POST', description: 'Create new resource', usage: 'Add new data' },
        { method: 'PUT', description: 'Update entire resource', usage: 'Replace resource' },
        { method: 'PATCH', description: 'Partial update', usage: 'Modify specific fields' },
        { method: 'DELETE', description: 'Remove resource', usage: 'Delete data' }
      ]
    };
  }
  
  // Git and version control questions
  if (normalizedQuestion.includes('git') || normalizedQuestion.includes('github') || 
      normalizedQuestion.includes('version control') || normalizedQuestion.includes('git command')) {
    return {
      description: 'Git is a distributed version control system for tracking changes in source code.',
      tableData: [
        { command: 'git init', description: 'Initialize repository', usage: 'Start new repo' },
        { command: 'git clone', description: 'Copy repository', usage: 'git clone <url>' },
        { command: 'git add', description: 'Stage changes', usage: 'git add . or git add <file>' },
        { command: 'git commit', description: 'Save changes', usage: 'git commit -m "message"' },
        { command: 'git push', description: 'Upload to remote', usage: 'git push origin main' },
        { command: 'git pull', description: 'Download changes', usage: 'git pull origin main' },
        { command: 'git branch', description: 'Manage branches', usage: 'git branch or git branch <name>' }
      ]
    };
  }
  
  // React Hooks questions
  if (normalizedQuestion.includes('hook') && normalizedQuestion.includes('react')) {
    return {
      description: 'React Hooks are functions that let you use state and other React features in functional components.',
      tableData: [
        { hook: 'useState', description: 'Manage component state', usage: 'const [state, setState] = useState(initial)' },
        { hook: 'useEffect', description: 'Handle side effects', usage: 'useEffect(() => {}, [deps])' },
        { hook: 'useContext', description: 'Access context values', usage: 'const value = useContext(MyContext)' },
        { hook: 'useRef', description: 'Create mutable references', usage: 'const ref = useRef(initialValue)' }
      ]
    };
  }
  
  // Handle async/await and promises
  if (normalizedQuestion.includes('async') || normalizedQuestion.includes('await') || 
      normalizedQuestion.includes('promise')) {
    return {
      description: 'Async/await is a modern way to handle asynchronous operations in JavaScript.',
      tableData: [
        { concept: 'async function', description: 'Function that returns a promise', example: 'async function fetchData() {}' },
        { concept: 'await', description: 'Wait for promise to resolve', example: 'const data = await fetch(url)' },
        { concept: 'Error Handling', description: 'Use try/catch blocks', example: 'try { await operation() } catch (e) {}' },
        { concept: 'Parallel Execution', description: 'Use Promise.all()', example: 'await Promise.all([promise1, promise2])' }
      ]
    };
  }
  
  // CSS Grid and Flexbox questions
  if (normalizedQuestion.includes('grid') || normalizedQuestion.includes('flexbox') || 
      (normalizedQuestion.includes('css') && (normalizedQuestion.includes('layout') || 
       normalizedQuestion.includes('flex')))) {
    return {
      description: 'CSS Grid and Flexbox serve different purposes in layout design.',
      tableData: [
        { feature: 'CSS Grid', description: '2D layout system', use: 'Complex layouts, page structure' },
        { feature: 'Flexbox', description: '1D layout system', use: 'Component alignment, spacing' },
        { feature: 'Grid Use Cases', description: 'Full page layouts, card grids', example: 'display: grid' },
        { feature: 'Flexbox Use Cases', description: 'Navigation bars, centering content', example: 'display: flex' }
      ]
    };
  }
  
  // React questions
  if (normalizedQuestion.includes('react') || normalizedQuestion.includes('component')) {
    return {
      description: 'React is a powerful library for building user interfaces with component-based architecture.',
      tableData: [
        { concept: 'Components', description: 'Reusable UI building blocks', type: 'Core Feature' },
        { concept: 'Props', description: 'Data passed to components', type: 'Data Flow' },
        { concept: 'State', description: 'Component internal data', type: 'Data Management' },
        { concept: 'Hooks', description: 'Functions to use React features', type: 'Modern API' }
      ]
    };
  }
  
  if (normalizedQuestion.includes('javascript') || normalizedQuestion.includes('js')) {
    return {
      description: 'JavaScript is a versatile programming language used for web development.',
      tableData: [
        { topic: 'Variables', description: 'let, const, var declarations', category: 'Basics' },
        { topic: 'Functions', description: 'Regular and arrow functions', category: 'Basics' },
        { topic: 'Arrays', description: 'Methods like map, filter, reduce', category: 'Data Structures' },
        { topic: 'Objects', description: 'Key-value pairs and methods', category: 'Data Structures' },
        { topic: 'Async/Await', description: 'Handling asynchronous operations', category: 'Advanced' }
      ]
    };
  }
  
  if (normalizedQuestion.includes('node') || normalizedQuestion.includes('express') || normalizedQuestion.includes('backend')) {
    return {
      description: 'Node.js and Express provide a robust backend solution for web applications.',
      tableData: [
        { feature: 'Node.js', description: 'JavaScript runtime environment', use: 'Server-side JS' },
        { feature: 'Express', description: 'Web framework for Node.js', use: 'API creation' },
        { feature: 'Middleware', description: 'Functions that process requests', use: 'Request handling' },
        { feature: 'Routes', description: 'Define API endpoints', use: 'URL mapping' }
      ]
    };
  }
  
  if (normalizedQuestion.includes('tailwind') || normalizedQuestion.includes('css') || normalizedQuestion.includes('styling')) {
    return {
      description: 'Tailwind CSS provides utility classes for rapid UI development.',
      tableData: [
        { class: 'flex', description: 'Display flexbox layout', example: 'flex items-center' },
        { class: 'grid', description: 'CSS Grid layout', example: 'grid grid-cols-3' },
        { class: 'rounded', description: 'Border radius utilities', example: 'rounded-lg' },
        { class: 'shadow', description: 'Box shadow effects', example: 'shadow-md' },
        { class: 'hover:', description: 'Hover state modifiers', example: 'hover:bg-blue-500' }
      ]
    };
  }
  
  // Default response
  return {
    description: 'Here is some structured information related to your question.',
    tableData: [
      { item: 'Feature 1', description: 'Description of feature 1', category: 'General' },
      { item: 'Feature 2', description: 'Description of feature 2', category: 'General' },
      { item: 'Feature 3', description: 'Description of feature 3', category: 'General' },
      { item: 'Feature 4', description: 'Description of feature 4', category: 'General' }
    ]
  };
};

/**
 * Session ID Generator
 * 
 * Generates unique session IDs for new chat sessions.
 * Uses a simple counter approach - in production, would use UUID
 * or database-generated IDs.
 * Starts from 11 since we have predefined sessions 1-10
 */
let sessionCounter = 11;
const generateNewSessionId = () => {
  return `session-${sessionCounter++}`;
};

module.exports = {
  generateSessions,
  sessionHistories,
  generateTableResponse,
  generateNewSessionId
};

