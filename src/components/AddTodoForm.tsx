import { useState } from "react";
import axios from "axios";
import { Todo } from "../types/todo";

interface AddTodoFormProps {
  onAdd: (newTodo: Todo) => void;
}


export const AddTodoForm = ({ onAdd }: AddTodoFormProps) => {
    const [todo, setTodo] = useState({
        title: "",
        description: ""
    })
    const [isLoading, setIsLoading] = useState(false)



    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

      
        if(todo.title.trim() && todo.description.trim()) {
          setIsLoading(true)
            setTimeout(async () => {
              try {

                // Fetch existing todos to generate proper ID
                const todosResponse = await axios.get<Todo[]>("http://localhost:3001/data")
                const dbTodos = todosResponse.data


                // Generate a new todo ID
                const addID = (prev:Todo[]) => {
                    if(prev.length === 0) return "1"
                    const maxId = Math.max(...prev.map(item => parseInt(item.id.toString())))
                    return (maxId + 1).toString()
                }

                // Create a new todo object
                const dbTodo: Todo = {
                  id: addID(dbTodos),
                  title: todo.title,
                  description: todo.description,
                  completed: false,
                  createdAt: new Date().toISOString(),
                  updatedAt: new Date().toISOString()
                }

                // Send the todo to the DB
                const response = await axios.post("http://localhost:3001/data", dbTodo)
                console.log('Todo created:', response.data)

                // Notify parent component
                    onAdd(response.data)

                    setTodo({
                        title: "",
                        description: ""
                    })
            } catch (error) {
                console.error('Error creating todo:', error)

            }
            finally{
                setIsLoading(false)
            }
            }, 3000)
        }
    }

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target
        setTodo(prev => ({
            ...prev,
            [name]: value
        }))
    }

    return (
    <div className="bg-white p-6 rounded-md shadow-md relative">
      <h1 className="text-lg font-semibold text-gray-950 text-center py-3">Add A New Todo</h1>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <input
            type="text"
            name="title"
            value={todo.title}
            onChange={handleInputChange}
            placeholder="What needs to be done?"
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg text-base font-inherit transition-colors duration-200 focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-indigo-100 disabled:bg-gray-100 disabled:cursor-not-allowed"
            autoComplete="off"
          />
        </div>

          <div className="mb-4">
            <textarea
              name="description"
              value={todo.description}
              onChange={handleInputChange}
              placeholder="Add a description"
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg text-base font-inherit transition-colors duration-200 focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-indigo-100 disabled:bg-gray-100 disabled:cursor-not-allowed resize-y min-h-20"
              rows={3}
            />
          </div>
          <div className="flex gap-4 justify-end">
            <button
              type="submit"
              className={`${isLoading ? 'bg-gray-500' : 'bg-sky-500'} hover:bg-sky-600 hover:cursor-pointer disabled:bg-gray-300 disabled:cursor-not-allowed text-white px-4 py-2 rounded-xl`}
            >
              {isLoading ? (
                            <>
                                <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                            </>
                        ) : (
                            'Add Todo'
                        )}
            </button>
              
          </div>
      </form>
    </div>
  );
}