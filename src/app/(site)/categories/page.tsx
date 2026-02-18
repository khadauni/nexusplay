import { Metadata } from 'next';
import { GradientText } from '@/components/ui';
import { CategoryShowcase } from '@/components/home/CategoryShowcase';
import { Breadcrumbs } from '@/components/shared/Breadcrumbs';
import { getAllCategories } from '@/lib/categories';

export const metadata: Metadata = {
  title: 'Game Categories',
  description:
    'Browse games by category. From action and arcade to puzzle and RPG — find your perfect game genre.',
};

export default async function CategoriesPage() {
  const categories = await getAllCategories();

  return (
    <div className="pt-20 sm:pt-24 pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <Breadcrumbs items={[{ label: 'Categories' }]} />
        </div>

        <div className="mb-8">
          <h1 className="font-heading text-3xl sm:text-4xl font-bold text-white">
            Game{' '}
            <GradientText>Categories</GradientText>
          </h1>
          <p className="mt-2 text-slate-500">
            Explore {categories.length} genres of amazing games
          </p>
        </div>

        <CategoryShowcase categories={categories} />
      </div>
    </div>
  );
}
