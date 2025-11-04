import { useEffect, useMemo, useState } from 'react'
import './App.css'
import TodoForm from './components/TodoForm'
import TodoItem from './components/TodoItem'
import TodoFilters from './components/TodoFilters'
import { createTodo, deleteTodo, listTodos, updateTodo } from './services/todoApi'
import { CreateTodoInput, Todo, UpdateTodoInput } from './types/todo'

function App() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [filters, setFilters] = useState<{ completed: 'all' | 'true' | 'false'; priority: '' | 'low' | 'medium' | 'high' }>(
    { completed: 'all', priority: '' }
  )

  async function fetchTodos() {
    setLoading(true)
    setError(null)
    try {
      const list = await listTodos({
        completed: filters.completed === 'all' ? undefined : filters.completed === 'true',
        priority: filters.priority || undefined,
      })
      setTodos(list)
    } catch (e: any) {
      setError(e?.message ?? '목록을 불러오지 못했습니다.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchTodos()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters])

  async function handleCreate(data: CreateTodoInput) {
    const saved = await createTodo(data)
    setTodos((prev) => [saved, ...prev])
  }

  async function handleUpdate(id: string, data: UpdateTodoInput) {
    const updated = await updateTodo(id, data)
    setTodos((prev) => prev.map((t) => (t._id === id ? updated : t)))
  }

  async function handleDelete(id: string) {
    await deleteTodo(id)
    setTodos((prev) => prev.filter((t) => t._id !== id))
  }

  return (
    <div className="container">
      <h1>할일</h1>
      <TodoForm onSubmit={handleCreate} />
      <TodoFilters completed={filters.completed} priority={filters.priority} onChange={setFilters} />
      {loading && <p>불러오는 중...</p>}
      {error && <p className="error">{error}</p>}
      <ul className="todo-list">
        {todos.map((todo) => (
          <TodoItem key={todo._id} todo={todo} onUpdate={handleUpdate} onDelete={handleDelete} />
        ))}
      </ul>
    </div>
  )
}

export default App
