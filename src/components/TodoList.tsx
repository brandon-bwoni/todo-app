import { TodoItem } from "./TodoItem"
import { data } from "../data/todos.json"


export const TodoList = () => {
  return (
    <div className=" bg-white rounded-xl shadow-md overflow-hidden">
        <div className="flex flex-col">
            {data.map((todo) => {
                return(
                    <TodoItem
                        key={todo.id}
                        id={todo.id}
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

