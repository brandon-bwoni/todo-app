import { useState, useEffect } from "react";
import axios from "axios";
import { Todo, UpdateTodoRequest } from "../types/todo";

interface EditTodoFormProps {
  todoToEdit: Todo;
  onEditComplete?: (updatedTodo: Todo) => void;
  onCancel?: () => void;
}

export const EditTodoForm = ({ todoToEdit, onEditComplete, onCancel }: EditTodoFormProps) => {
    const [todo, setTodo] = useState({
        title: todoToEdit.title,
        description: todoToEdit.description
    })
    const [isLoading, setIsLoading] = useState(false)

    // Update form when todoToEdit changes
    useEffect(() => {
        setTodo({
            title: todoToEdit.title,
            description: todoToEdit.description
        })
    }, [todoToEdit])


const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if(todo.title.trim() && todo.description.trim()) {
        setIsLoading(true)
        setTimeout(async () => {
            try {
                // Create the update request with only updatable fields
                const updateRequest: UpdateTodoRequest = {
                    id: todoToEdit.id,
                    title: todo.title.trim(),
                    description: todo.description.trim(),
                    completed: todoToEdit.completed
                }

                // Send PATCH request with only the fields to update
                const response = await axios.patch(`http://localhost:3001/data/${todoToEdit.id}`, updateRequest)
                
                console.log('Todo updated:', response.data)
                onEditComplete?.(response.data)
                
            } catch (error) {
                console.error('Error updating todo:', error)
            } finally {
                setIsLoading(false)
            }
        }, 2000)
    }
}

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target
        setTodo(prev => ({
            ...prev,
            [name]: value
        }))
    }

    const handleCancel = () => {
        // Reset form to original values
        setTodo({
            title: todoToEdit.title,
            description: todoToEdit.description
        })
        onCancel?.()
    }

    return (
        <div className="bg-white p-6 rounded-md shadow-md relative">
            <h1 className="text-lg font-semibold text-blue-950 text-center py-3">Edit Task</h1>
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
                        disabled={isLoading}
                    />
                </div>

                <div className="mb-4">
                    <textarea
                        name="description"
                        value={todo.description}
                        onChange={handleInputChange}
                        placeholder="Add a description (optional)"
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg text-base font-inherit transition-colors duration-200 focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-indigo-100 disabled:bg-gray-100 disabled:cursor-not-allowed resize-y min-h-20"
                        rows={3}
                        disabled={isLoading}
                    />
                </div>

                <div className="flex gap-4 justify-end">
                    <button
                        type="submit"
                        disabled={isLoading}
                        className={`${isLoading ? 'bg-gray-500' : 'bg-sky-500'} hover:bg-sky-600 hover:cursor-pointer disabled:bg-gray-300 disabled:cursor-not-allowed text-white px-4 py-2 rounded-xl flex items-center gap-2`}
                    >
                        {isLoading ? (
                            <>
                                <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                            </>
                        ) : (
                            'Update Todo'
                        )}
                    </button>
                    <button
                        type="button"
                        onClick={handleCancel}
                        disabled={isLoading}
                        className="bg-transparent hover:bg-gray-200 hover:cursor-pointer disabled:cursor-not-allowed text-blue-950 border border-gray-200 px-4 py-2 rounded-xl"
                    >
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    );
}