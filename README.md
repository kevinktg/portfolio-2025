# TODO Memory Bank 🧠

A modern, full-stack TODO list application with memory bank functionality, built with React, TypeScript, Node.js, and SQLite. Features a beautiful dark mode UI and comprehensive task management capabilities.

## ✨ Features

- **Modern Dark Mode UI** - Beautiful gradient design with glassmorphism effects
- **Full CRUD Operations** - Create, read, update, and delete tasks
- **Smart Filtering** - Filter by category, completion status, and search
- **Priority Management** - Set low, medium, or high priority for tasks
- **Category Organization** - Organize tasks with custom categories
- **Real-time Search** - Search through task titles and descriptions
- **Responsive Design** - Works perfectly on desktop, tablet, and mobile
- **Data Persistence** - SQLite database for reliable data storage
- **TypeScript** - Full type safety and better development experience

## 🚀 Quick Start

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd todo-memory-bank
   ```

2. **Install dependencies**
   ```bash
   # Install backend dependencies
   npm install
   
   # Install frontend dependencies
   cd client
   npm install
   cd ..
   ```

3. **Start the development servers**
   ```bash
   # Start both backend and frontend (recommended)
   npm run dev
   
   # Or start them separately:
   npm run server    # Backend on port 5000
   npm run client    # Frontend on port 3000
   ```

4. **Open your browser**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## 🏗️ Architecture

### Backend (Node.js + Express)
- **Server**: `server/index.js` - Main Express server with API routes
- **Database**: SQLite with automatic table creation
- **API Endpoints**:
  - `GET /api/tasks` - Get all tasks with optional filters
  - `POST /api/tasks` - Create a new task
  - `PUT /api/tasks/:id` - Update an existing task
  - `DELETE /api/tasks/:id` - Delete a task
  - `GET /api/categories` - Get all categories

### Frontend (React + TypeScript)
- **Components**:
  - `App.tsx` - Main application component
  - `TaskList.tsx` - Display and manage task lists
  - `TaskItem.tsx` - Individual task component with edit/delete
  - `TaskForm.tsx` - Modal form for creating/editing tasks
  - `TaskFilters.tsx` - Search and filter functionality
- **Services**: `api.ts` - API communication layer
- **Types**: `types/index.ts` - TypeScript type definitions

## 🎨 UI Features

### Dark Mode Design
- Gradient backgrounds with glassmorphism effects
- Smooth animations and hover effects
- Custom scrollbars and focus states
- Responsive grid layouts

### Interactive Elements
- Inline task editing with keyboard shortcuts
- Drag-and-drop ready interface
- Modal forms with backdrop blur
- Toast notifications for actions

## 📱 Usage

### Creating Tasks
1. Click the "Add Task" button in the header
2. Fill in the task details:
   - **Title** (required)
   - **Description** (optional)
   - **Priority** (low/medium/high)
   - **Category** (select existing or create new)
3. Click "Create Task" to save

### Managing Tasks
- **Complete**: Click the circle icon next to the task title
- **Edit**: Click the edit icon to modify task details
- **Delete**: Click the trash icon to remove the task
- **Inline Editing**: Double-click on task title or description

### Filtering and Search
- **Search**: Use the search bar to find tasks by title or description
- **Category Filter**: Select a category to show only related tasks
- **Status Filter**: Filter by pending or completed tasks
- **Clear Filters**: Click "Clear All" to reset all filters

## 🛠️ Development

### Project Structure
```
todo-memory-bank/
├── server/
│   └── index.js          # Express server and API routes
├── client/
│   ├── public/
│   │   └── index.html    # HTML template
│   ├── src/
│   │   ├── components/   # React components
│   │   ├── services/     # API services
│   │   ├── types/        # TypeScript types
│   │   ├── App.tsx       # Main app component
│   │   └── index.tsx     # React entry point
│   └── package.json      # Frontend dependencies
├── package.json          # Backend dependencies
└── README.md            # This file
```

### Available Scripts
```bash
npm run dev          # Start both servers in development
npm run server       # Start backend server only
npm run client       # Start frontend server only
npm run build        # Build frontend for production
npm run install-all  # Install all dependencies
```

### Environment Variables
Create a `.env` file in the root directory:
```env
PORT=5000                    # Backend port (default: 5000)
REACT_APP_API_URL=http://localhost:5000/api  # Frontend API URL
```

## 🧪 Testing

The application includes comprehensive error handling and validation:
- Form validation for required fields
- API error handling with user-friendly messages
- Network error recovery
- Input sanitization

## 🚀 Deployment

### Production Build
```bash
# Build the frontend
npm run build

# The backend will serve the built frontend files
npm start
```

### Database
The SQLite database (`server/database.sqlite`) is automatically created on first run. For production, consider:
- Using a more robust database (PostgreSQL, MySQL)
- Implementing database migrations
- Adding backup strategies

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Built with React, TypeScript, and Node.js
- Icons from Lucide React
- Styled with modern CSS and glassmorphism effects
- Inspired by modern task management applications

---

**Happy Tasking! 🎯**
