'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Plus, Inbox } from 'lucide-react';
import { TaskDialog } from './task-dialog';

export function EmptyState() {
  const [dialogOpen, setDialogOpen] = useState(false);

  return (
    <>
      <div className="flex flex-col items-center justify-center text-center p-8 border-2 border-dashed rounded-lg h-96">
        <Inbox className="h-16 w-16 text-muted-foreground" />
        <h2 className="mt-6 text-xl font-semibold">You're all caught up!</h2>
        <p className="mt-2 text-muted-foreground">You have no tasks. Get started by creating a new one.</p>
        <Button onClick={() => setDialogOpen(true)} className="mt-6">
          <Plus className="mr-2 h-4 w-4" /> Create Task
        </Button>
      </div>
      <TaskDialog open={dialogOpen} onOpenChange={setDialogOpen} />
    </>
  );
}
