import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { GradientText } from '@/components/ui';
import { GameGrid } from '@/components/game/GameGrid';
import { Breadcrumbs } from '@/components/shared/Breadcrumbs';
import { getGamesByCategory } from '@/lib/games';
import { getCategoryBySlug, getAllCategories } from '@/lib/categories';

interface CategoryPageProps {
  params: Promise<{ category: string }>;
}

export async function generateStaticParams() {
  const categories = await getAllCategories();
  return categories.map((cat) => ({ category: cat.slug }));
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { category } = await params;
  const cat = await getCategoryBySlug(category);
  if (!cat) return { title: 'Category Not Found' };

  return {
    title: `${cat.name} Games`,
    description: cat.description,
    alternates: {
      canonical: `/categories/${cat.slug}`,
    },
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category } = await params;
  const [cat, games] = await Promise.all([
    getCategoryBySlug(category),
    getGamesByCategory(category),
  ]);

  if (!cat) notFound();

  return (
    <div className="pt-20 sm:pt-24 pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <Breadcrumbs
            items={[
              { label: 'Categories', href: '/categories' },
              { label: cat.name },
            ]}
          />
        </div>

        <div className="mb-8">
          <h1 className="font-heading text-3xl sm:text-4xl font-bold text-white">
            <GradientText>{cat.name}</GradientText>{' '}
            Games
          </h1>
          <p className="mt-2 text-slate-500">
            {cat.description} — {games.length} games
          </p>
        </div>

        <GameGrid games={games} columns={4} />
      </div>
    </div>
  );
}
