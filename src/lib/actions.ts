'use server';

import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { createTask, deleteTask, updateTask } from './data';
import { suggestTaskCategories } from '@/ai/flows/suggest-task-categories';
import { dynamicallyAdjustTaskPriorities } from '@/ai/flows/dynamically-adjust-task-priorities';
import type { Task, TaskPriority, TaskStatus } from './types';

const taskSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string().optional(),
  dueDate: z.string().min(1, 'Due date is required'),
  priority: z.enum(['low', 'medium', 'high']),
  status: z.enum(['todo', 'in-progress', 'done']),
  category: z.string().optional(),
});

export async function createTaskAction(prevState: any, formData: FormData) {
  try {
    const validatedFields = taskSchema.safeParse(Object.fromEntries(formData.entries()));

    if (!validatedFields.success) {
      return {
        message: 'Invalid form data.',
        errors: validatedFields.error.flatten().fieldErrors,
      };
    }
    
    await createTask({ ...validatedFields.data, priority: validatedFields.data.priority as TaskPriority, status: validatedFields.data.status as TaskStatus });
    revalidatePath('/');
    return { message: 'Task created successfully.' };
  } catch (e) {
    return { message: 'Failed to create task.' };
  }
}

export async function updateTaskAction(id: string, prevState: any, formData: FormData) {
  try {
    const validatedFields = taskSchema.safeParse(Object.fromEntries(formData.entries()));

    if (!validatedFields.success) {
      return {
        message: 'Invalid form data.',
        errors: validatedFields.error.flatten().fieldErrors,
      };
    }

    await updateTask(id, { ...validatedFields.data, priority: validatedFields.data.priority as TaskPriority, status: validatedFields.data.status as TaskStatus });
    revalidatePath('/');
    return { message: 'Task updated successfully.' };
  } catch (e) {
    return { message: 'Failed to update task.' };
  }
}

export async function updateTaskStatusAction(id: string, status: TaskStatus) {
  try {
    await updateTask(id, { status });
    revalidatePath('/');
  } catch (e) {
    console.error(e);
  }
}

export async function updateTaskPriorityAction(id: string, priority: TaskPriority) {
    try {
        await updateTask(id, { priority });
        revalidatePath('/');
        return { message: 'Priority updated.' };
    } catch (e) {
        return { message: 'Failed to update priority.' };
    }
}


export async function deleteTaskAction(id: string) {
  try {
    await deleteTask(id);
    revalidatePath('/');
    return { message: 'Task deleted successfully.' };
  } catch (e) {
    return { message: 'Failed to delete task.' };
  }
}

export async function suggestCategoriesAction(title: string, description: string) {
  if (!title && !description) {
    return [];
  }
  try {
    const result = await suggestTaskCategories({ title, description });
    return result.categories;
  } catch (error) {
    console.error('AI category suggestion failed:', error);
    return [];
  }
}

export async function suggestPriorityAction(task: Task) {
    try {
        const userBehaviorData = JSON.stringify({
            completionHistory: "User tends to complete tasks 1-2 days before the deadline.",
            timeSpent: "Average time on high priority tasks is 3 hours.",
            preferredWorkTimes: "User is most active during 10am - 4pm on weekdays."
        });

        const result = await dynamicallyAdjustTaskPriorities({
            taskId: task.id,
            userBehaviorData,
            deadline: task.dueDate,
            currentPriority: task.priority
        });
        return result;

    } catch (error) {
        console.error('AI priority suggestion failed:', error);
        return { error: 'Failed to get suggestion.' };
    }
}
