import { getTasks } from '@/lib/data';
import { Header } from '@/components/header';
import { TaskCard } from '@/components/task-card';
import { TaskControls } from '@/components/task-controls';
import { EmptyState } from '@/components/empty-state';
import type { TaskStatus, TaskPriority } from '@/lib/types';

export default async function Home({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const sortBy = typeof searchParams.sortBy === 'string' ? searchParams.sortBy : 'createdAt';
  const filterByStatus = typeof searchParams.filterByStatus === 'string' ? (searchParams.filterByStatus as TaskStatus | 'all') : 'all';
  const filterByPriority = typeof searchParams.filterByPriority === 'string' ? (searchParams.filterByPriority as TaskPriority | 'all') : 'all';

  const tasks = await getTasks({ sortBy, filterByStatus, filterByPriority });

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-1 w-full max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
        <div className="flex flex-wrap gap-4 justify-between items-center mb-6">
          <h1 className="text-3xl font-bold font-headline text-primary">My Tasks</h1>
          <TaskControls />
        </div>
        {tasks.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {tasks.map(task => (
              <TaskCard key={task.id} task={task} />
            ))}
          </div>
        ) : (
          <EmptyState />
        )}
      </main>
    </div>
  );
}
