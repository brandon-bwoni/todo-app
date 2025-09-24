# Todo Application - React + TypeScript + Vite

A modern, fully-featured Todo application built with React, TypeScript, and Vite, featuring a clean UI with Tailwind CSS and JSON Server backend integration for persistent data storage.

## Key Features

### Core Functionality
- **Todo Management**: Create, read, update, and delete todos with intuitive UI
- **Task Completion**: Mark todos as complete/incomplete with visual feedback and strikethrough styling
- **Modal Editing**: Edit todo titles and descriptions in a dedicated modal form
- **Confirmation Dialogs**: Safe deletion with custom modal confirmation prompts
- **Real-time Updates**: Persistent data storage with JSON Server backend

### Backend Integration
- **JSON Server**: RESTful API with full CRUD operations
- **Persistent Storage**: Data persists between application restarts
- **Real Network Requests**: Actual HTTP requests with proper error handling
- **Loading States**: Component-level loading management with spinners
- **Auto ID Generation**: Smart ID generation for new todos

### User Experience
- **Loading Spinners**: Visual feedback during async operations
- **Error Handling**: User-friendly error messages with dismissible alerts
- **Responsive Design**: Mobile-first design that works on all screen sizes
- **Visual States**: Completed todos appear faded with strikethrough text
- **Disabled Actions**: Edit functionality disabled for completed todos

### Technical Excellence
- **Strict TypeScript**: Complete type safety with custom interfaces
- **Modern React**: Built with React hooks and functional components
- **Component Architecture**: Self-contained components managing their own state
- **Clean Separation**: Each component handles its own API calls and loading states
- **Date Formatting**: Human-readable date and time formatting

## Technology Stack

- **Frontend Framework**: React with TypeScript
- **Build Tool**: Vite with hot module replacement
- **Styling**: Tailwind CSS for responsive design
- **Backend**: JSON Server for REST API simulation
- **HTTP Client**: Axios for API requests
- **Development**: ESLint for code quality
- **Icons**: React Icons for UI elements

## Getting Started

### Prerequisites

Make sure you have the following installed on your machine:
- **Node.js** (version 18.0 or higher)
- **npm** (usually comes with Node.js)

### Clone the Repository

```bash
git clone <repository-url>
cd todo-app
```

### Install Dependencies

```bash
npm install
```

### Start JSON Server

Before running the application, you need to start the JSON Server to provide the backend API:

```bash
npx json-server --watch src/data/todos.json --port 3001
```

This will start the JSON Server at `http://localhost:3001` with the following endpoints:
- GET `/data` - Fetch all todos
- POST `/data` - Create a new todo
- PUT `/data/:id` - Update a todo
- DELETE `/data/:id` - Delete a todo

### Run the Development Server

In a new terminal window, start the React application:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`.

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start the development server with hot reloading |
| `npm run build` | Create an optimized production build |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint to check code quality |
| `npx json-server --watch src/data/todos.json --port 3001` | Start JSON Server backend |

## Project Structure

```
src/
├── components/          # React components
│   ├── AddTodoForm.tsx  # Form for adding new todos with loading states
│   ├── EditTodoForm.tsx # Modal form for editing existing todos
│   ├── TodoItem.tsx     # Individual todo item with self-managed state
│   ├── TodoList.tsx     # List container for todos
│   └── DeleteModal.tsx  # Confirmation modal for deletion
├── data/                # JSON Server data
│   └── todos.json       # Persistent todo data storage
├── types/               # TypeScript type definitions
│   └── todo.ts          # Todo interfaces and type definitions
├── App.tsx              # Main application component
├── App.css              # Global styles and Tailwind imports
└── main.tsx             # Application entry point
```

## Usage

### Adding Todos
1. Fill in the todo title in "What needs to be done?" field
2. Add an optional description
3. Click "Add Todo" to save (shows spinner while saving)
4. Form resets automatically after successful creation

### Managing Todos
- **Complete**: Check/uncheck the checkbox next to any todo
- **Edit**: Click the edit (pencil) icon to open the edit modal
- **Delete**: Click the delete (trash) icon to open confirmation modal
- **Visual States**: Completed todos appear faded with strikethrough text

### Loading States
- Add form shows spinner text during creation
- Edit modal shows spinner text during updates  
- Individual todo items manage their own loading states
- Delete operations show loading states on confirmation

### Data Persistence
- All changes are saved to JSON Server backend
- Data persists between browser refreshes and application restarts
- Real-time updates with proper error handling

## Design Features

- **Modern UI**: Clean, card-based design with subtle shadows and rounded corners
- **Color Scheme**: Sky blue theme with gradient headers
- **Responsive**: Mobile-first design that adapts to all screen sizes
- **Visual Feedback**: Completed todos appear faded with strikethrough styling
- **Smooth Transitions**: CSS transitions for loading states and hover effects
- **Modal Interface**: Dedicated modals for editing and deletion confirmation

## Development Features

- **Hot Module Replacement**: Instant updates during development
- **TypeScript**: Full type checking and IntelliSense support
- **ESLint**: Comprehensive code quality checking
- **Component-Level State**: Each component manages its own loading and error states
- **Real Backend**: JSON Server provides realistic API interactions
- **String-Based IDs**: Consistent string ID usage throughout the application

## API Endpoints

The JSON Server provides the following REST endpoints:

- **GET** `/data` - Retrieve all todos
- **POST** `/data` - Create a new todo
- **PUT** `/data/:id` - Update an existing todo
- **DELETE** `/data/:id` - Delete a todo by ID

### Todo Data Structure

```typescript
interface Todo {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  createdAt: string;
  updatedAt: string | null;
}
```

## Contributing

This project uses:
- **TypeScript** with strict mode enabled
- **ESLint** for code quality
- **Component-based architecture** with self-contained state management
- **JSON Server** for backend simulation

Make sure to run `npm run lint` before committing changes.

## License

This project was built by Brandon Bwoni for demonstration purposes. Kindly contact the developer for any issues pertaining the project.
