import Link from 'next/link';
import Image from 'next/image';
import type { Article } from '@/lib/types';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import SaveArticleButton from './save-article-button';

type Props = {
  article: Article;
};

export default function NewsCard({ article }: Props) {
  return (
    <Card className="flex flex-col h-full overflow-hidden transition-shadow duration-300 hover:shadow-accent/20 hover:shadow-lg rounded-lg">
      <CardHeader className="p-0">
        <Link href={`/article/${article.slug}`} className="block aspect-video relative">
          <Image
            src={article.imageUrl}
            alt={article.title}
            fill
            className="w-full h-full object-cover"
            data-ai-hint={article.imageHint}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </Link>
      </CardHeader>
      <CardContent className="flex-grow p-4">
        <Badge variant="secondary" className="mb-2">{article.category}</Badge>
        <CardTitle className="font-headline text-lg leading-tight">
          <Link href={`/article/${article.slug}`} className="hover:text-primary transition-colors line-clamp-2">
            {article.title}
          </Link>
        </CardTitle>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex justify-between items-center text-xs text-muted-foreground">
        <span>{article.source}</span>
        <SaveArticleButton article={article} />
      </CardFooter>
    </Card>
  );
}
