'use client';

import { useState, useEffect } from 'react';
import { format, isPast, formatDistanceToNow } from 'date-fns';
import { Task } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { MoreVertical, Pencil, Trash2 } from 'lucide-react';
import { updateTaskStatusAction } from '@/lib/actions';
import { TaskDialog } from './task-dialog';
import { DeleteTaskDialog } from './delete-task-dialog';
import { AiPrioritySuggester } from './ai-priority-suggester';

interface TaskCardProps {
  task: Task;
}

const priorityMap: { [key in Task['priority']]: string } = {
  high: 'bg-red-500 hover:bg-red-600',
  medium: 'bg-yellow-500 hover:bg-yellow-600',
  low: 'bg-green-500 hover:bg-green-600',
};

export function TaskCard({ task }: TaskCardProps) {
  const [isDone, setIsDone] = useState(task.status === 'done');
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [dueDateText, setDueDateText] = useState('');

  const dueDate = new Date(task.dueDate);
  const isOverdue = isPast(dueDate) && task.status !== 'done';

  useEffect(() => {
    const formattedDueDate = isDone
      ? 'Completed'
      : isOverdue
      ? `Overdue ${formatDistanceToNow(dueDate, { addSuffix: true })}`
      : format(dueDate, 'MMM d');
    setDueDateText(formattedDueDate);
  }, [isDone, isOverdue, dueDate]);


  const handleStatusChange = async (checked: boolean) => {
    setIsDone(checked);
    await updateTaskStatusAction(task.id, checked ? 'done' : 'todo');
  };

  return (
    <>
      <Card className={cn('flex flex-col transition-all duration-300', isDone ? 'bg-card/50' : 'bg-card', isDone && 'border-dashed')}>
        <CardHeader className="flex-row items-start gap-4 space-y-0 pb-4">
          <Checkbox checked={isDone} onCheckedChange={(checked) => handleStatusChange(Boolean(checked))} className="mt-1" aria-label={`Mark ${task.title} as done`} />
          <div className="flex-1">
            <CardTitle className={cn('text-lg', isDone && 'line-through text-muted-foreground')}>
              {task.title}
            </CardTitle>
            {task.description && (
              <CardDescription className={cn('mt-1 text-sm', isDone && 'line-through text-muted-foreground')}>
                {task.description}
              </CardDescription>
            )}
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8 flex-shrink-0">
                <MoreVertical className="h-4 w-4" />
                <span className="sr-only">More options</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => setEditDialogOpen(true)}>
                <Pencil className="mr-2 h-4 w-4" />
                Edit
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setDeleteDialogOpen(true)} className="text-destructive">
                <Trash2 className="mr-2 h-4 w-4" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </CardHeader>
        <CardContent className="flex-grow">
          {task.category && <Badge variant="secondary">{task.category}</Badge>}
        </CardContent>
        <CardFooter className="flex justify-between items-center text-sm">
          <div
            className={cn(
              'font-medium min-h-[20px]',
              isOverdue ? 'text-destructive' : 'text-muted-foreground',
              isDone && 'text-muted-foreground'
            )}
          >
            {dueDateText}
          </div>
          <div className="flex items-center gap-2">
            <AiPrioritySuggester task={task} />
            <Badge variant="outline" className={cn('border-transparent text-primary-foreground', priorityMap[task.priority])}>
              {task.priority}
            </Badge>
          </div>
        </CardFooter>
      </Card>
      <TaskDialog open={editDialogOpen} onOpenChange={setEditDialogOpen} task={task} />
      <DeleteTaskDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen} taskId={task.id} />
    </>
  );
}
