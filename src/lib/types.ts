export type TaskPriority = 'low' | 'medium' | 'high';
export type TaskStatus = 'todo' | 'in-progress' | 'done';

export type Task = {
  id: string;
  title: string;
  description?: string;
  dueDate: string; // ISO string
  priority: TaskPriority;
  status: TaskStatus;
  category?: string;
  createdAt: string; // ISO string
};
