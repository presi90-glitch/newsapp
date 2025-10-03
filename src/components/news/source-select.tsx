'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

type Props = {
  sources: string[];
};

export default function SourceSelect({ sources }: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentSource = searchParams.get('source');

  const handleValueChange = (source: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (source === 'all') {
      params.delete('source');
    } else {
      params.set('source', source);
    }
    router.push(`/?${params.toString()}`, { scroll: false });
  };

  return (
    <Select onValueChange={handleValueChange} value={currentSource || 'all'}>
      <SelectTrigger className="w-full sm:w-[180px] text-xs sm:text-sm">
        <SelectValue placeholder="Filter by source..." />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="all">All Sources</SelectItem>
        {sources.map((source) => (
          <SelectItem key={source} value={source}>
            {source}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
