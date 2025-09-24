import { FaRegEdit } from "react-icons/fa";
import { MdDeleteOutline } from "react-icons/md";
import type { Todo } from '../types/todo';

export const TodoItem = ({
    title, 
    description, 
    createdAt, 
    updatedAt}: Todo) => {
    return (
        <div className="flex items-start gap-4 p-6 border-b border-gray-100 last:border-b-0 transition-colors duration-200 hover:bg-gray-50 relative">
          <div className="flex-1 min-w-0">
            <div className="flex items-start gap-3 mb-2">
              <input
                type="checkbox"
                className="w-5 h-5 mt-0.5 cursor-pointer accent-indigo-500 disabled:cursor-not-allowed"
              />
              <h3 className="text-lg font-semibold flex-1 break-words ">
                {title}
              </h3>
            </div>
            <p className="text-gray-600 leading-relaxed break-words my-2 ml-8">
              {description}
            </p>
            <div className="flex gap-4 mt-2 ml-8">
              <span className="text-sm text-gray-400">
                Created: {createdAt}
              </span>
              <span className="text-sm text-gray-400">
                Updated: {updatedAt}
              </span>
            </div>
          </div>
          <div className="flex gap-2 flex-shrink-0">
            <button
              className="hover:bg-indigo-100 disabled:opacity-50 disabled:cursor-not-allowed p-2 rounded-md cursor-pointer text-lg transition-colors duration-200 w-9 h-9 flex items-center justify-center"
            >
                <FaRegEdit className="w-4 h-4" />
            </button>
            <button
              className="hover:bg-red-100 disabled:opacity-50 disabled:cursor-not-allowed p-2 rounded-md cursor-pointer text-lg transition-colors duration-200 w-9 h-9 flex items-center justify-center"
            >
              <MdDeleteOutline className="w-6 h-6 text-red-600" />
            </button>
          </div>
        </div>
    );
}