export type Article = {
  id: string;
  slug: string;
  title: string;
  headline: string;
  content: string;
  imageUrl: string;
  imageHint: string;
  category: 'Politics' | 'Sports' | 'Technology' | 'Business' | 'World';
  source: 'NewsWave' | 'The Daily Chronicle' | 'TechToday' | 'Global Insights';
  publishedAt: string;
};
