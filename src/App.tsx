import { useState, useEffect } from 'react';
import axios from 'axios';
import type { Todo } from './types/todo';
import { TodoList } from './components/TodoList';
import { AddTodoForm } from './components/AddTodoForm';

interface LoadingState {
  isLoading: boolean;
  error: string | null;
}

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loadingState, setLoadingState] = useState<LoadingState>({
    isLoading: true,
    error: null,
  });

  useEffect(() => {
    loadTodos();
  }, []);

  const loadTodos =  () => {
    setLoadingState({ isLoading: true, error: null });
    setTimeout(async () => {
      try {
      const response = await axios.get<Todo[]>("http://localhost:3001/data");
      setTodos(response.data);
      setLoadingState({ isLoading: false, error: null });
    } catch (error) {
      console.error('Error loading todos:', error);
      setLoadingState({ isLoading: false, error: 'Failed to load todos' });
    }
    }, 2000)
    
  };

  // Update the todos state when a new todo is added
  const handleAddTodo = (newTodo: Todo) => {
    setTodos(prev => [...prev, newTodo]);
  };

  const clearError = () => {
    setLoadingState(prev => ({ ...prev, error: null }));
  };

  if (loadingState.isLoading) {
    return (
      <div className="min-h-screen max-w-4xl mx-auto p-4 flex flex-col">
        <div className="flex flex-col items-center justify-center min-h-96 gap-4">
          <div className="w-16 h-16 border-4 border-gray-300 border-t-sky-500 rounded-full animate-spin"></div>
          <h2 className="text-2xl font-semibold text-gray-700">Loading todos...</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen max-w-4xl mx-auto p-4 flex flex-col">
      <header className="text-center p-6 bg-gradient-to-br from-sky-500 to-blue-600 text-white rounded-xl shadow-md">
        <h1 className="text-4xl font-bold mb-2">Todo Application</h1>
        <p className="text-lg opacity-90">Manage your tasks efficiently</p>
      </header>

      {loadingState.error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4 flex justify-between items-center">
          <span>{loadingState.error}</span>
          <button onClick={clearError} className="text-red-700 hover:bg-red-100 px-2 py-1 rounded text-xl">
            ✕
          </button>
        </div>
      )}

      <main className="flex-1 flex flex-col gap-8">
        <AddTodoForm onAdd={handleAddTodo} />
        <TodoList todos={todos}/>

        {!loadingState.isLoading && todos.length === 0 && (
          <div className="text-center py-8">
            <div className="bg-white p-8 rounded-xl shadow-md">
              <h3 className="text-xl font-semibold text-gray-700 mb-4">No todos yet!</h3>
              <p className="text-gray-600 mb-6">Create your first todo to get started.</p>
              <button
                onClick={loadTodos}
                className="bg-sky-500 hover:bg-sky-600 text-white px-4 py-2 rounded-xl font-medium transition-colors duration-200"
              >
                Refresh
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;