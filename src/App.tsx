import { TodoItem } from "./components/TodoItem"
import { TodoList } from "./components/TodoList"

const App = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold">Todo App</h1>
      <TodoList />
      <TodoItem/>
    </div>
  )
}

export default App