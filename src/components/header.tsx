'use client';

import { ListTodo, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { TaskDialog } from './task-dialog';
import { useState } from 'react';

export function Header() {
  const [dialogOpen, setDialogOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b bg-card">
        <div className="container flex h-16 items-center space-x-4 sm:justify-between sm:space-x-0">
          <div className="flex gap-4 items-center">
            <ListTodo className="h-7 w-7 text-primary" />
            <h1 className="text-2xl font-bold text-primary font-headline">TaskMaster Pro</h1>
          </div>

          <div className="flex flex-1 items-center justify-end space-x-4">
            <Button onClick={() => setDialogOpen(true)} className="hidden sm:flex">
              <Plus className="mr-2 h-4 w-4" /> New Task
            </Button>
          </div>
        </div>
      </header>
      <TaskDialog open={dialogOpen} onOpenChange={setDialogOpen} />
      <Button onClick={() => setDialogOpen(true)} className="sm:hidden fixed bottom-4 right-4 h-14 w-14 rounded-full shadow-lg">
        <Plus className="h-6 w-6" />
        <span className="sr-only">New Task</span>
      </Button>
    </>
  );
}
