import { Todo } from "../types/todo";

export const mockTodos: Todo[] = [
  {
    id: 1,
    title: 'Learn TypeScript',
    description: 'Complete the TypeScript fundamentals course',
    completed: false,
    createdAt: '2024-01-15',
    updatedAt: '2024-01-15',
  },
  {
    id: 2,
    title: 'Build React App',
    description: 'Create a todo application using React and TypeScript',
    completed: false,
    createdAt: '2024-01-16',
    updatedAt: '2024-01-16',
  },
  {
    id: 3,
    title: 'Deploy Application',
    description: 'Deploy the todo app to a hosting service',
    completed: false,
    createdAt: '2024-01-17',
    updatedAt: '2024-01-18',
  },
];