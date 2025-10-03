import { newsData } from '@/lib/news-data';
import NewsCard from '@/components/news/news-card';
import CategoryFilters from '@/components/news/category-filters';

type HomePageProps = {
  searchParams: {
    category?: string;
    source?: string;
  };
};

export default function Home({ searchParams }: HomePageProps) {
  const { category, source } = searchParams;

  const filteredArticles = newsData.filter((article) => {
    const categoryMatch = !category || article.category === category;
    const sourceMatch = !source || article.source === source;
    return categoryMatch && sourceMatch;
  });

  const categories = [...new Set(newsData.map((article) => article.category))];

  return (
    <main className="container mx-auto py-8 px-4">
      <div className="mb-8 text-center">
        <h1 className="text-4xl md:text-5xl font-headline font-bold mb-2">Latest Headlines</h1>
        <p className="text-lg text-muted-foreground">Your daily digest of what matters.</p>
      </div>

      <div className="mb-8 flex justify-center">
        <CategoryFilters categories={categories} />
      </div>

      {filteredArticles.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredArticles.map((article) => (
            <NewsCard key={article.id} article={article} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 border rounded-lg bg-card">
          <h2 className="text-2xl font-headline mb-2">No Articles Found</h2>
          <p className="text-muted-foreground">Try adjusting your filters.</p>
        </div>
      )}
    </main>
  );
}
