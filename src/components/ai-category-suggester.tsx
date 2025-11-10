'use client';

import { useState, useTransition } from 'react';
import { Wand2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { suggestCategoriesAction } from '@/lib/actions';
import { Badge } from './ui/badge';

interface AiCategorySuggesterProps {
  title: string;
  description?: string;
  onSelectCategory: (category: string) => void;
  children: React.ReactNode;
}

export function AiCategorySuggester({ title, description, onSelectCategory, children }: AiCategorySuggesterProps) {
  const [isPending, startTransition] = useTransition();
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleSuggest = () => {
    startTransition(async () => {
      setError(null);
      setSuggestions([]);
      const result = await suggestCategoriesAction(title, description || '');
      if (Array.isArray(result)) {
        setSuggestions(result);
      } else {
        setError('Could not get suggestions.');
      }
    });
  };

  return (
    <div className="space-y-2">
      {children}
      <div>
        <Button type="button" variant="outline" size="sm" onClick={handleSuggest} disabled={isPending || !title}>
          <Wand2 className="mr-2 h-4 w-4" />
          {isPending ? 'Thinking...' : 'Suggest Category'}
        </Button>
        <div className="mt-2 flex flex-wrap gap-2">
          {suggestions.map((suggestion, index) => (
            <Badge
              key={index}
              variant="secondary"
              className="cursor-pointer hover:bg-accent hover:text-accent-foreground"
              onClick={() => onSelectCategory(suggestion)}
            >
              {suggestion}
            </Badge>
          ))}
          {error && <p className="text-sm text-destructive">{error}</p>}
        </div>
      </div>
    </div>
  );
}
