import { useState } from "react";

export const AddTodoForm = () => {
    const [todo, setTodo] = useState({
        title: "",
        description: ""
    })

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
       if(todo.title.trim() && todo.description.trim()){
        console.log('Todo object:', todo)
        setTodo({
            title: "",
            description: ""
        })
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
    <div className="bg-white p-6 rounded-md shadow-lg relative">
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
              placeholder="Add a description (optional)"
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg text-base font-inherit transition-colors duration-200 focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-indigo-100 disabled:bg-gray-100 disabled:cursor-not-allowed resize-y min-h-20"
              rows={3}
            />
          </div>
          <div className="flex gap-4 justify-end">
            <button
              type="submit"
              className="bg-sky-500 hover:bg-sky-600 hover:cursor-pointer disabled:bg-gray-300 disabled:cursor-not-allowed text-white px-4 py-2 rounded-xl"
            >
              Submit
            </button>
              <button
                type="button"
                className="bg-transparent hover:bg-gray-200 hover:cursor-pointer disabled:cursor-not-allowed text-black border border-gray-200 px-4 py-2 rounded-xl"
              >
                Cancel
              </button>
          </div>
      </form>
    </div>
  );
}