'use client';

import { useState } from 'react';
import { Search, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { getAiSearchResults } from '@/app/actions';
import { ScrollArea } from './ui/scroll-area';

type Inputs = {
  query: string;
};

export function AISearch() {
  const [isOpen, setIsOpen] = useState(false);
  const [results, setResults] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { register, handleSubmit, reset } = useForm<Inputs>();

  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    if (!data.query.trim()) return;

    setIsLoading(true);
    setResults('');

    try {
      const searchResults = await getAiSearchResults({ query: data.query });
      setResults(searchResults);
    } catch (error) {
      console.error('AI Search failed:', error);
      setResults('Sorry, something went wrong while searching. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleOpenChange = (open: boolean) => {
    setIsOpen(open);
    if (!open) {
      reset();
      setResults('');
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon">
          <Search />
          <span className="sr-only">Search</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[625px]">
        <DialogHeader>
          <DialogTitle className="font-headline">AI-Powered Search</DialogTitle>
          <DialogDescription>
            Ask anything about our projects, services, or design philosophy.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="flex items-center gap-2">
          <Input
            {...register('query')}
            placeholder="e.g., 'Tell me about the Modern Villa project'"
            disabled={isLoading}
          />
          <Button type="submit" disabled={isLoading}>
            {isLoading ? <Loader2 className="animate-spin" /> : <Search />}
            <span className="sr-only">Search</span>
          </Button>
        </form>
        {(isLoading || results) && (
           <ScrollArea className="mt-4 border rounded-md h-[300px] p-4">
            {isLoading && (
              <div className="flex items-center gap-2 text-muted-foreground">
                <Loader2 className="animate-spin h-4 w-4" />
                <span>Searching portfolio...</span>
              </div>
            )}
            {results && <div className="prose prose-sm max-w-none whitespace-pre-wrap">{results}</div>}
           </ScrollArea>
        )}
      </DialogContent>
    </Dialog>
  );
}
