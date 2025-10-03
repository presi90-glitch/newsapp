'use client';

import { useState, useEffect } from 'react';
import NewsCard from '@/components/news/news-card';
import { newsData } from '@/lib/news-data';
import useLocalStorage from '@/hooks/use-local-storage';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';

export default function SavedArticlesPage() {
  const [savedArticleIds] = useLocalStorage<string[]>('saved-articles', []);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const savedArticles = newsData.filter(article => savedArticleIds.includes(article.id)).sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
  
  if (!isClient) {
    return (
        <main className="container mx-auto py-8 px-4">
            <h1 className="text-3xl font-headline font-bold mb-8">Saved Articles</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {[...Array(4)].map((_, i) => (
                    <CardSkeleton key={i} />
                ))}
            </div>
        </main>
    );
  }

  return (
    <main className="container mx-auto py-8 px-4">
      <h1 className="text-3xl font-headline font-bold mb-8">Saved Articles</h1>
      {savedArticles.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {savedArticles.map((article) => (
            <NewsCard key={article.id} article={article} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 border rounded-lg bg-card mt-8">
          <h2 className="text-2xl font-headline mb-2">No Saved Articles Yet</h2>
          <p className="text-muted-foreground mb-4">Click the bookmark icon on an article to save it for later.</p>
          <Button asChild>
            <Link href="/">Browse Articles</Link>
          </Button>
        </div>
      )}
    </main>
  );
}

const CardSkeleton = () => (
    <div className="bg-card p-4 rounded-lg border space-y-4">
        <Skeleton className="w-full h-40" />
        <Skeleton className="h-4 w-1/4" />
        <Skeleton className="h-5 w-full" />
        <Skeleton className="h-5 w-3/4" />
        <div className="flex justify-between pt-2">
            <Skeleton className="h-4 w-1/3" />
            <Skeleton className="h-8 w-8" />
        </div>
    </div>
);
