import { newsData } from '@/lib/news-data';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Calendar, Tag, Building } from 'lucide-react';
import { format } from 'date-fns';
import SaveArticleButton from '@/components/news/save-article-button';
import ShareButtons from '@/components/news/share-buttons';
import { Separator } from '@/components/ui/separator';

type ArticlePageProps = {
  params: {
    slug: string;
  };
};

export async function generateStaticParams() {
    return newsData.map((article) => ({
      slug: article.slug,
    }));
  }

export default function ArticlePage({ params }: ArticlePageProps) {
  const article = newsData.find((a) => a.slug === params.slug);

  if (!article) {
    notFound();
  }

  return (
    <main className="container mx-auto py-12 px-4">
      <article className="max-w-4xl mx-auto">
        <header className="mb-8">
            <Badge variant="secondary" className="mb-4">{article.category}</Badge>
            <h1 className="text-4xl md:text-5xl font-headline font-bold mb-4">{article.title}</h1>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-muted-foreground text-sm">
                <div className="flex items-center gap-2">
                <Building className="h-4 w-4" />
                <span>{article.source}</span>
                </div>
                <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <time dateTime={article.publishedAt}>{format(new Date(article.publishedAt), 'MMMM d, yyyy')}</time>
                </div>
            </div>
        </header>

        <div className="relative w-full aspect-video mb-8 rounded-lg overflow-hidden shadow-lg">
          <Image
            src={article.imageUrl}
            alt={article.title}
            fill
            className="object-cover"
            data-ai-hint={article.imageHint}
            priority
            sizes="(max-width: 1024px) 100vw, 896px"
          />
        </div>

        <div className="article-content max-w-none mb-8 font-body text-lg">
          <p className="lead text-xl text-muted-foreground mb-6">{article.headline}</p>
          <div dangerouslySetInnerHTML={{ __html: article.content }} />
        </div>
        
        <Separator className="my-8" />
        
        <footer className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">Enjoy the read? Save or share it!</p>
            <div className="flex items-center gap-2">
                <SaveArticleButton article={article} />
                <ShareButtons article={article} />
            </div>
        </footer>
      </article>
    </main>
  );
}
