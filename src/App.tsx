import { AddTodoForm } from "./components/AddTodoForm"
import { TodoItem } from "./components/TodoItem"
import { TodoList } from "./components/TodoList"

const App = () => {
  return (
    <div className="min-h-screen max-w-4xl mx-auto p-4 flex flex-col">
      <h1 className="text-3xl font-bold">Todo App</h1>
      <TodoList />
      {/* <TodoItem/> */}
      <AddTodoForm/>
    </div>
  )
}

export default App