export interface Todo {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  createdAt: string;
  updatedAt: string 
}

export interface UpdateTodoRequest {
  id: string;
  title?: string;
  description?: string;
  completed?: boolean;
}

export interface AddTodoFormProps {
  onAdd: (newTodo: Todo) => Promise<void>;
}

export interface TodoListProps {
  todos: Todo[];
}