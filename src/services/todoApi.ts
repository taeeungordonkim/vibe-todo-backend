import { CreateTodoInput, Todo, UpdateTodoInput } from '../types/todo'

const BASE = '/api'

async function request<T>(input: RequestInfo, init?: RequestInit): Promise<T> {
  const res = await fetch(input, {
    headers: { 'Content-Type': 'application/json' },
    ...init,
  })
  const contentType = res.headers.get('content-type') || ''
  const isJson = contentType.includes('application/json')
  if (!res.ok) {
    if (isJson) {
      const data = await res.json().catch(() => ({} as any))
      const msg = (data && (data.error || data.message)) || res.statusText
      throw new Error(String(msg))
    }
    const text = await res.text().catch(() => '')
    throw new Error(text || res.statusText)
  }
  if (!isJson) {
    const text = await res.text().catch(() => '')
    throw new Error(text || '서버가 JSON이 아닌 응답을 보냈습니다.')
  }
  return (await res.json()) as T
}

export async function listTodos(params?: { completed?: boolean; priority?: string }): Promise<Todo[]> {
  const search = new URLSearchParams()
  if (params?.completed !== undefined) search.set('completed', String(params.completed))
  if (params?.priority) search.set('priority', params.priority)
  const qs = search.toString()
  return request<Todo[]>(`${BASE}/todos${qs ? `?${qs}` : ''}`)
}

export async function getTodo(id: string): Promise<Todo> {
  return request<Todo>(`${BASE}/todos/${id}`)
}

export async function createTodo(input: CreateTodoInput): Promise<Todo> {
  return request<Todo>(`${BASE}/todos`, {
    method: 'POST',
    body: JSON.stringify(input),
  })
}

export async function updateTodo(id: string, input: UpdateTodoInput): Promise<Todo> {
  return request<Todo>(`${BASE}/todos/${id}`, {
    method: 'PUT',
    body: JSON.stringify(input),
  })
}

export async function deleteTodo(id: string): Promise<void> {
  await request(`${BASE}/todos/${id}`, { method: 'DELETE' })
}


