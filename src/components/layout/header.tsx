import Link from 'next/link';
import { Newspaper } from 'lucide-react';
import SourceSelect from '@/components/news/source-select';
import { newsData } from '@/lib/news-data';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Button } from '../ui/button';
import { Menu } from 'lucide-react';


export function Header() {
  const sources = [...new Set(newsData.map(article => article.source))];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <div className="mr-4 md:mr-8 flex items-center">
          <Link href="/" className="flex items-center gap-2 font-bold">
            <Newspaper className="h-6 w-6 text-primary" />
            <span className="font-headline text-lg">NewsFlash</span>
          </Link>
        </div>
        <div className="items-center flex-1 hidden md:flex">
          <nav className="flex items-center gap-6 text-sm">
            <Link href="/" className="transition-colors hover:text-foreground/80 text-foreground/60">Home</Link>
            <Link href="/saved" className="transition-colors hover:text-foreground/80 text-foreground/60">Saved Articles</Link>
          </nav>
        </div>
        <div className="flex items-center justify-end gap-4 flex-1">
          <SourceSelect sources={sources} />
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon">
                  <Menu className="h-4 w-4" />
                </Button>
              </SheetTrigger>
              <SheetContent>
                <nav className="flex flex-col gap-4 mt-8">
                  <Link href="/" className="transition-colors hover:text-foreground/80 text-foreground/60 text-lg">Home</Link>
                  <Link href="/saved" className="transition-colors hover:text-foreground/80 text-foreground/60 text-lg">Saved Articles</Link>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
