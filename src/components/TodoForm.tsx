import { FormEvent, useState } from 'react'
import { CreateTodoInput, Todo, TodoPriority } from '../types/todo'

type Props = {
  initial?: Partial<Todo>
  onSubmit: (data: CreateTodoInput) => Promise<void> | void
  onCancel?: () => void
}

const priorities: TodoPriority[] = ['low', 'medium', 'high']

export default function TodoForm({ initial, onSubmit, onCancel }: Props) {
  const [title, setTitle] = useState(initial?.title ?? '')
  const [description, setDescription] = useState(initial?.description ?? '')
  const [priority, setPriority] = useState<TodoPriority | ''>((initial?.priority as TodoPriority) ?? '')
  const [dueDate, setDueDate] = useState<string>(initial?.dueDate ?? '')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!title.trim()) {
      setError('제목은 필수입니다.')
      return
    }
    setError(null)
    setSubmitting(true)
    try {
      await Promise.resolve(
        onSubmit({
          title: title.trim(),
          description: description.trim() || undefined,
          priority: (priority || undefined) as TodoPriority | undefined,
          dueDate: dueDate || undefined,
        })
      )
      setTitle('')
      setDescription('')
      setPriority('')
      setDueDate('')
    } catch (err: any) {
      setError(err?.message ?? '저장 중 오류가 발생했습니다.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="todo-form">
      <input
        placeholder="제목"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        disabled={submitting}
      />
      <input
        placeholder="설명"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        disabled={submitting}
      />
      <select value={priority} onChange={(e) => setPriority(e.target.value as TodoPriority | '')} disabled={submitting}>
        <option value="">우선순위</option>
        {priorities.map((p) => (
          <option key={p} value={p}>
            {p}
          </option>
        ))}
      </select>
      <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} disabled={submitting} />
      <div className="actions">
        <button type="submit" disabled={submitting}>저장</button>
        {onCancel && (
          <button type="button" onClick={onCancel} disabled={submitting}>
            취소
          </button>
        )}
      </div>
      {error && <p className="error">{error}</p>}
    </form>
  )
}




