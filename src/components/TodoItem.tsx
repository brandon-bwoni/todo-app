import { useState } from "react";
import axios from "axios";
import { FaRegEdit } from "react-icons/fa";
import { MdDeleteOutline } from "react-icons/md";
import type { Todo } from '../types/todo';

interface TodoItemsProps extends Todo {
  onDelete?: (id: string) => void;
}

export const TodoItem = ({
    id,
    title, 
    description, 
    createdAt, 
    updatedAt,
    onDelete
  }: TodoItemsProps) => {
      const [isLoading, setIsLoading] = useState(false)
      const [isDeleted, setIsDeleted] = useState(false)

      const deleteTodo = async (todoId: string) => {
        setIsLoading(true)
        setTimeout(async () => {
          try {
            // Delete Todo
            await axios.delete(`http://localhost:3001/data/${todoId}`)
            
            console.log(`Todo with ID ${todoId} deleted succefully`)

            // Mark as deleted and notify parent
            setIsDeleted(true)
            onDelete?.(todoId)

          } catch (error) {
            if (axios.isAxiosError(error)) {
          console.error('Delete error details:', {
            status: error.response?.status,
            statusText: error.response?.statusText,
            url: error.config?.url,
            method: error.config?.method
          })
          
          if (error.response?.status === 404) {
            console.error(`Todo with ID ${todoId} not found on server`)
          }
        } else {
          console.error('Error deleting todo:', error)
        }
          } finally{
            setIsLoading(false)
          }
          
        }, 3000)
      }

      if (isDeleted){
        return null
      }

    return (
        <div className="flex items-start  gap-4 p-4 border-b border-sky-50 " key={id}>
          <div className="flex-1 ">
            <div className="flex items-center gap-3 ">
              <input
                type="checkbox"
                className="w-4 h-4 cursor-pointer accent-sky-500 disabled:cursor-not-allowed"
              />
              <h2 className="text-lg font-semibold flex-1 break-words ">
                {title}
              </h2>
            </div>
            <div className="flex flex-col gap-2">
            <p className="text-gray-600 text-sm lg:text-base leading-5 break-words ml-8">
              {description}
            </p>
            <div className="flex gap-4 ml-8">
              <span className="text-xs text-gray-400">
                Created: {createdAt}
              </span>
              <span className="text-xs text-gray-400">
                Updated: {updatedAt || "Never"}
              </span>
            </div>
            </div>
          </div>
          <div className="flex gap-1 flex-shrink-0 justify-center
           items-center">
            <button
              className="w-9 h-9  disabled:opacity-50 disabled:cursor-not-allowed rounded-md cursor-pointer  flex items-center justify-center"
            >
                <FaRegEdit className="w-4 h-4 text-sky-500" />
            </button>
            <button
              onClick={() => deleteTodo(id)}
              disabled={isLoading}
              className="w-9 h-9 disabled:opacity-50 disabled:cursor-not-allowed rounded-md cursor-pointer flex items-center justify-center"
            >
              <MdDeleteOutline className= {`w-5 h-5 ${isLoading ? 'text-gray-400' : 'text-red-500'}`} />
            </button>
          </div>
        </div>
    );
}