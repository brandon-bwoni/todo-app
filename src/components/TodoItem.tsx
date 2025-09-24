import React, { useState } from "react";
import axios from "axios";
import { FaRegEdit } from "react-icons/fa";
import { MdDeleteOutline } from "react-icons/md";

import { EditTodoForm } from "./EditTodoForm";
import { DeleteModal } from "./DeleteModal";
import type { Todo } from '../types/todo';

interface TodoItemsProps extends Todo {
  onDelete?: (id: string) => void;
  onUpdate?: (updatedTodo: Todo) => void;
}

export const TodoItem = ({
    id,
    title, 
    description, 
    createdAt, 
    updatedAt,
    completed,
    onUpdate,
    onDelete
  }: TodoItemsProps) => {
      const [isLoading, setIsLoading] = useState(false)
      const [isDeleted, setIsDeleted] = useState(false)
      const [isEditModalOpen, setIsEditModalOpen] = useState(false)
      const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)
      const [isCompleted, setIsCompleted] = useState(completed)

       // Local state for todo data that can be updated
      const [localTodo, setLocalTodo] = useState({
        title,
        description,
        updatedAt
      })

      // Function to format date to human-readable format
      const formatDate = (dateString: string | null): string => {
        if (!dateString) {
          return "Never"
        }

        try {
          const date = new Date(dateString)
          // Check if date is valid
          if (isNaN(date.getTime())) {
            return "Never"
          }
          
          return date.toLocaleString('en-US', {
            year: 'numeric',
            month: 'short',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
            hour12: true
          })
        } catch (error) {
          console.error("Error while parsing date", error)
          return "Never"
        }
      }

      const deleteTodo = async (todoId: string) => {
        setIsLoading(true)
        setTimeout(async () => {
          try {
            // Delete Todo
            await axios.delete(`http://localhost:3001/data/${todoId}`)
            
            console.log(`Todo with ID ${todoId} deleted successfully`)

            setIsDeleted(true)
            onDelete?.(todoId)

          } catch (error) {
            if (axios.isAxiosError(error)) {
          console.error('Delete error details:', {
            status: error.response?.status,
          })
          
          if (error.response?.status === 404) {
            console.error(`Todo with ID ${todoId} not found on server`)
          }
        } else {
          console.error('Error deleting todo:', error)
        }
          } finally{
            setIsLoading(false)
            setIsDeleteModalOpen(false)
          }
          
        }, 3000)
      }

      /**
       * Handle checkbox change
       */
      const handleCheckboxChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const newCompletedStatus = e.target.checked
        setIsCompleted(newCompletedStatus)

       setTimeout(async () => {
         try {
          // Update the Todo on the server
          const updatedTodo: Todo = {
            id,
            title: localTodo.title,
            description: localTodo.description,
            completed: newCompletedStatus,
            createdAt,
            updatedAt: new Date().toISOString()

          }

          const response = await axios.put(`http://localhost:3001/data/${id}`, updatedTodo)
          console.log("Todo completion status updated", response.data)

          // Update local state with new updatedAt
          setLocalTodo(prev => ({
            ...prev,
            updatedAt: response.data.updatedAt
          }))

          // Notify parent component
          onUpdate?.(response.data)
        } catch (error) {
          console.error(error)
          setIsCompleted(!newCompletedStatus)
        }
       }, 3000)
      }



      /**
       * Edit logic
       */

      // Handle click edit event
      const handleEditClick = () => {
        if(isCompleted) return
        setIsEditModalOpen(true)
      }

       // Handle completed edit
      const handleEditComplete = (updatedTodo: Todo) => {
        setIsEditModalOpen(false)


         // Update local state with new todo data
        setLocalTodo({
          title: updatedTodo.title,
          description: updatedTodo.description,
          updatedAt: updatedTodo.updatedAt
        })

        setIsCompleted(updatedTodo.completed)

        // Notify parent component
        onUpdate?.(updatedTodo)
      }
       // Handle cancel edit event
      const handleEditCancel = () => {
        setIsEditModalOpen(false)
      }


      /**
       * Delete logic
       */
      // Handle click delete event
      const handleDeleteClick = () => {
        setIsDeleteModalOpen(true)
      }

      // Handle delete cancellable
      const handleCancelDelete = () => {
        setIsDeleteModalOpen(false)
      }

      const handleConfirmDelete = () => {
        deleteTodo(id)
      }
     

     

      // The current todo object for edit
      const currentTodo: Todo = {
        id,
        title: localTodo.title,
        description: localTodo.description,
        completed: isCompleted,
        createdAt,
        updatedAt: localTodo.updatedAt
      }



      if (isDeleted){
        return null
      }

    return (
      <>
                <div className={`flex items-start gap-4 p-4 border-b border-sky-50 transition-opacity duration-200 ${isCompleted ? 'opacity-50' : 'opacity-100'}`} key={id}>
          <div className="flex-1 ">
            <div className="flex items-center gap-3 ">
              <input
                type="checkbox"
                checked={isCompleted}
                onChange={handleCheckboxChange}
                className="w-4 h-4 cursor-pointer accent-sky-500 disabled:cursor-not-allowed"
              />
              <h2 className={`text-lg font-semibold flex-1 break-words transition-all duration-200 ${isCompleted ? 'line-through text-gray-400' : 'text-gray-900'}`}>
                {localTodo.title}
              </h2>
            </div>
            <div className="flex flex-col gap-2">
            <p className={`text-sm lg:text-base leading-5 break-words ml-8 transition-colors duration-200 ${isCompleted ? 'text-gray-400 line-through' : 'text-gray-600'}`}>
              {localTodo.description}
            </p>
            <div className="flex gap-4 ml-8">
              <span className={`text-xs transition-colors duration-200 ${isCompleted ? 'text-gray-300' : 'text-gray-400'}`}>
                Created: {formatDate(createdAt)}
              </span>
              <span className={`text-xs transition-colors duration-200 ${isCompleted ? 'text-gray-300' : 'text-gray-400'}`}>
                completedAt: {formatDate(localTodo.updatedAt) } 
              </span>
            </div>
           <p className={`text-xs transition-colors duration-200 font-medium ml-8 ${isCompleted ? 'text-green-500' : 'text-blue-500'}`}>
                {isCompleted ? "Completed" : "Pending"}
              </p>
            </div>
          </div>
          <div className="flex gap-1 flex-shrink-0 justify-center
           items-center">
            <button
              onClick={handleEditClick}
              disabled={isCompleted}
              className={`w-9 h-9 rounded-md flex items-center justify-center transition-colors duration-200 ${
                isCompleted 
                  ? 'opacity-50 cursor-not-allowed' 
                  : 'cursor-pointer hover:bg-gray-100'
              }`}
            >
              <FaRegEdit className={`w-4 h-4 transition-colors duration-200 ${isCompleted ? 'text-gray-300' : 'text-sky-500'}`} />
            </button>
            <button
              onClick={handleDeleteClick}
              disabled={isLoading}
              className="w-9 h-9 disabled:opacity-50 disabled:cursor-not-allowed rounded-md cursor-pointer flex items-center justify-center"
            >
              <MdDeleteOutline className= {`w-5 h-5 ${isLoading ? 'text-gray-400' : 'text-red-500'}`} />
            </button>
          </div>
        </div>

        {/* Modal Overlay and EditTodoForm */}
          {isEditModalOpen && !isCompleted && (
            <div className="fixed inset-0 bg-black/30 bg-opacity-50 flex items-center justify-center z-50">
              <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4 max-h-[90vh] overflow-y-auto">
                <EditTodoForm
                  todoToEdit={currentTodo}
                  onEditComplete={handleEditComplete}
                  onCancel={handleEditCancel}
                />
              </div>
            </div>
          )}

          {/* Delete Confirmation Modal */}
      {isDeleteModalOpen && (
      <DeleteModal
        title={localTodo.title}
        isLoading={isLoading}
        handleCancelDelete={handleCancelDelete}
        handleConfirmDelete={handleConfirmDelete}
      />
    )}
          </>
    );
}