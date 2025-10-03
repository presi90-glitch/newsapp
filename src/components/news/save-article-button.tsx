'use client';
import { useState, useEffect } from 'react';
import { Bookmark, BookmarkCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import useLocalStorage from '@/hooks/use-local-storage';
import type { Article } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '../ui/skeleton';

type Props = {
  article: Article;
};

export default function SaveArticleButton({ article }: Props) {
  const [savedArticles, setSavedArticles] = useLocalStorage<string[]>('saved-articles', []);
  const [isClient, setIsClient] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return <Skeleton className="h-8 w-8 rounded-md" />;
  }

  const isSaved = savedArticles.includes(article.id);

  const handleToggleSave = () => {
    if (isSaved) {
      setSavedArticles(savedArticles.filter((id) => id !== article.id));
      toast({ title: "Article removed", description: "This article has been removed from your saved list." });
    } else {
      setSavedArticles([...savedArticles, article.id]);
      toast({ title: "Article saved!", description: "You can find it in your 'Saved Articles' page." });
    }
  };

  return (
    <Button variant="ghost" size="icon" onClick={handleToggleSave} aria-label={isSaved ? 'Unsave article' : 'Save article'}>
      {isSaved ? (
        <BookmarkCheck className="h-5 w-5 text-primary" />
      ) : (
        <Bookmark className="h-5 w-5" />
      )}
    </Button>
  );
}
