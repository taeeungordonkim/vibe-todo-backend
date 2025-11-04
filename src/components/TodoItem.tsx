import { useState } from 'react'
import { Todo, UpdateTodoInput } from '../types/todo'

type Props = {
  todo: Todo
  onUpdate: (id: string, data: UpdateTodoInput) => Promise<void> | void
  onDelete: (id: string) => Promise<void> | void
}

export default function TodoItem({ todo, onUpdate, onDelete }: Props) {
  const [editing, setEditing] = useState(false)
  const [title, setTitle] = useState(todo.title)
  const [description, setDescription] = useState(todo.description ?? '')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function toggleComplete() {
    setBusy(true)
    setError(null)
    try {
      await Promise.resolve(onUpdate(todo._id, { completed: !todo.completed }))
    } catch (e: any) {
      setError(e?.message ?? '상태 변경 실패')
    } finally {
      setBusy(false)
    }
  }

  async function saveEdit() {
    if (!title.trim()) {
      setError('제목은 필수입니다.')
      return
    }
    setBusy(true)
    setError(null)
    try {
      await Promise.resolve(onUpdate(todo._id, { title: title.trim(), description: description.trim() || undefined }))
      setEditing(false)
    } catch (e: any) {
      setError(e?.message ?? '수정 실패')
    } finally {
      setBusy(false)
    }
  }

  async function handleDelete() {
    if (!confirm('삭제하시겠습니까?')) return
    setBusy(true)
    setError(null)
    try {
      await Promise.resolve(onDelete(todo._id))
    } catch (e: any) {
      setError(e?.message ?? '삭제 실패')
    } finally {
      setBusy(false)
    }
  }

  return (
    <li className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <input type="checkbox" checked={todo.completed} onChange={toggleComplete} disabled={busy} />
      {editing ? (
        <>
          <input value={title} onChange={(e) => setTitle(e.target.value)} disabled={busy} />
          <input value={description} onChange={(e) => setDescription(e.target.value)} disabled={busy} />
          <button onClick={saveEdit} disabled={busy}>저장</button>
          <button onClick={() => setEditing(false)} disabled={busy}>취소</button>
        </>
      ) : (
        <>
          <span className="title">{todo.title}</span>
          {todo.description && <span className="desc">{todo.description}</span>}
          {todo.priority && <span className={`priority ${todo.priority}`}>{todo.priority}</span>}
          {todo.dueDate && <span className="due">{new Date(todo.dueDate).toLocaleDateString()}</span>}
          <button onClick={() => setEditing(true)} disabled={busy}>수정</button>
          <button onClick={handleDelete} disabled={busy}>삭제</button>
        </>
      )}
      {error && <span className="error">{error}</span>}
    </li>
  )
}




