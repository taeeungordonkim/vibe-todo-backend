export type TodoPriority = 'low' | 'medium' | 'high'

export interface Todo {
  _id: string
  title: string
  description?: string
  completed: boolean
  priority?: TodoPriority
  dueDate?: string
  createdAt?: string
  updatedAt?: string
}

export interface CreateTodoInput {
  title: string
  description?: string
  priority?: TodoPriority
  dueDate?: string
}

export interface UpdateTodoInput {
  title?: string
  description?: string
  completed?: boolean
  priority?: TodoPriority
  dueDate?: string
}




