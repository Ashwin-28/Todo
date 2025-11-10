'use client';

import { useState } from 'react';
import { Lightbulb, Loader2 } from 'lucide-react';
import { Task, TaskPriority } from '@/lib/types';
import { Button } from './ui/button';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { suggestPriorityAction, updateTaskPriorityAction } from '@/lib/actions';
import { useToast } from '@/hooks/use-toast';

interface AiPrioritySuggesterProps {
  task: Task;
}

type Suggestion = {
  suggestedPriority: string;
  reasoning: string;
};

export function AiPrioritySuggester({ task }: AiPrioritySuggesterProps) {
  const [open, setOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [suggestion, setSuggestion] = useState<Suggestion | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const handleOpenChange = async (isOpen: boolean) => {
    setOpen(isOpen);
    if (isOpen && !suggestion) {
      setIsLoading(true);
      setError(null);
      const result = await suggestPriorityAction(task);
      if (result && 'suggestedPriority' in result) {
        setSuggestion(result as Suggestion);
      } else {
        setError('Could not get a suggestion at this time.');
      }
      setIsLoading(false);
    }
  };
  
  const handleApplySuggestion = async () => {
    if (suggestion) {
        const result = await updateTaskPriorityAction(task.id, suggestion.suggestedPriority as TaskPriority);
        toast({ title: result.message });
        setOpen(false);
    }
  }

  return (
    <Popover open={open} onOpenChange={handleOpenChange}>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-yellow-500">
          <Lightbulb className="h-4 w-4" />
          <span className="sr-only">AI Priority Suggestion</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80">
        <div className="grid gap-4">
          <div className="space-y-2">
            <h4 className="font-medium leading-none">AI Priority Suggestion</h4>
            <p className="text-sm text-muted-foreground">
              Based on the deadline and your work patterns.
            </p>
          </div>
          {isLoading && (
            <div className="flex items-center justify-center p-4">
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
          )}
          {error && <p className="text-sm text-destructive">{error}</p>}
          {suggestion && !isLoading && (
            <div className="space-y-4">
              <div className="text-sm space-y-2">
                <p>
                  Current priority is <span className="font-semibold">{task.priority}</span>. AI suggests setting it to{' '}
                  <span className="font-semibold text-accent">{suggestion.suggestedPriority}</span>.
                </p>
                <div>
                    <p className="font-medium">Reasoning:</p>
                    <p className="text-muted-foreground">{suggestion.reasoning}</p>
                </div>
              </div>
              <Button onClick={handleApplySuggestion} className="w-full" disabled={task.priority === suggestion.suggestedPriority}>
                {task.priority === suggestion.suggestedPriority ? 'Already Applied' : `Apply Suggestion`}
              </Button>
            </div>
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
}
