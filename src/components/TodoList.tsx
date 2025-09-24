import { TodoItem } from "./TodoItem"
import { mockTodos } from "../data/todos"

export const TodoList = () => {
  return (
    <div className="w-[80%] mx-auto my-16 bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="flex flex-col">
            {mockTodos.map((todo) => {
                return(
                    <TodoItem
                        key={todo.id}
                        title={todo.title}
                        description={todo.description}
                        createdAt={todo.createdAt}
                        completed={todo.completed}
                        updatedAt={todo.updatedAt}
                    />
                )
            })}
        </div>
    </div>
  )
}

