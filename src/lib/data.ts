'use server';

import { Task, TaskPriority, TaskStatus } from './types';

let tasks: Task[] = [
  {
    id: '1',
    title: 'Design landing page',
    description: 'Create a mockup for the new landing page in Figma.',
    dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
    priority: 'high',
    status: 'in-progress',
    category: 'Design',
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'Develop API endpoints',
    description: 'Set up the necessary API endpoints for user authentication.',
    dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
    priority: 'high',
    status: 'todo',
    category: 'Development',
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '3',
    title: 'Write blog post',
    description: 'Draft a blog post about the new features.',
    dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    priority: 'medium',
    status: 'todo',
    category: 'Marketing',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '4',
    title: 'Fix login bug',
    description: 'Users are reporting issues when logging in with social accounts.',
    dueDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString(),
    priority: 'high',
    status: 'done',
    category: 'Bug Fix',
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '5',
    title: 'Team meeting',
    description: 'Weekly sync-up with the development team.',
    dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
    priority: 'low',
    status: 'todo',
    category: 'Meeting',
    createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

const priorityOrder: Record<TaskPriority, number> = { high: 3, medium: 2, low: 1 };

// Simulate network latency
const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

export async function getTasks(options: {
  sortBy?: string;
  filterByStatus?: TaskStatus | 'all';
  filterByPriority?: TaskPriority | 'all';
} = {}): Promise<Task[]> {
  await delay(200);

  let filteredTasks = [...tasks];

  if (options.filterByStatus && options.filterByStatus !== 'all') {
    filteredTasks = filteredTasks.filter(task => task.status === options.filterByStatus);
  }

  if (options.filterByPriority && options.filterByPriority !== 'all') {
    filteredTasks = filteredTasks.filter(task => task.priority === options.filterByPriority);
  }

  if (options.sortBy) {
    filteredTasks.sort((a, b) => {
      switch (options.sortBy) {
        case 'dueDate':
          return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
        case 'priority':
          return priorityOrder[b.priority] - priorityOrder[a.priority];
        case 'createdAt':
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        default:
          return 0;
      }
    });
  }

  return filteredTasks;
}

export async function getTaskById(id: string): Promise<Task | undefined> {
  await delay(100);
  return tasks.find(task => task.id === id);
}

export async function createTask(taskData: Omit<Task, 'id' | 'createdAt'>): Promise<Task> {
  await delay(300);
  const newTask: Task = {
    ...taskData,
    id: String(Date.now() + Math.random()),
    createdAt: new Date().toISOString(),
  };
  tasks.unshift(newTask);
  return newTask;
}

export async function updateTask(id: string, updates: Partial<Omit<Task, 'id' | 'createdAt'>>): Promise<Task | null> {
  await delay(300);
  const taskIndex = tasks.findIndex(task => task.id === id);
  if (taskIndex === -1) return null;

  tasks[taskIndex] = { ...tasks[taskIndex], ...updates };
  return tasks[taskIndex];
}

export async function deleteTask(id: string): Promise<boolean> {
  await delay(300);
  const initialLength = tasks.length;
  tasks = tasks.filter(task => task.id !== id);
  return tasks.length < initialLength;
}
