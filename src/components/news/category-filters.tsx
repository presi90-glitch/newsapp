'use client';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';

type Props = {
  categories: string[];
};

export default function CategoryFilters({ categories }: Props) {
  const searchParams = useSearchParams();
  const currentCategory = searchParams.get('category');

  const createCategoryLink = (category: string | null) => {
    const params = new URLSearchParams(searchParams.toString());
    if (category) {
      params.set('category', category);
    } else {
      params.delete('category');
    }
    return `/?${params.toString()}`;
  };

  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Button asChild variant={!currentCategory ? 'default' : 'outline'}>
        <Link href={createCategoryLink(null)}>
          All
        </Link>
      </Button>
      {categories.map((category) => (
        <Button
          asChild
          key={category}
          variant={currentCategory === category ? 'default' : 'outline'}
        >
          <Link href={createCategoryLink(category)}>
            {category}
          </Link>
        </Button>
      ))}
    </div>
  );
}
