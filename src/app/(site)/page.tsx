import { HeroSection } from '@/components/home/HeroSection';
import { FeaturedCarousel } from '@/components/home/FeaturedCarousel';
import { TrendingSection } from '@/components/home/TrendingSection';
import { CategoryShowcase } from '@/components/home/CategoryShowcase';
import { RecentlyAdded } from '@/components/home/RecentlyAdded';
import { StatsSection } from '@/components/home/StatsSection';
import { getFeaturedGames } from '@/lib/games';
import { getAllCategories } from '@/lib/categories';

export default async function HomePage() {
  const [featured, categories] = await Promise.all([
    getFeaturedGames(),
    getAllCategories(),
  ]);

  return (
    <>
      <HeroSection />

      {/* Featured Carousel */}
      <section className="py-8 sm:py-12 -mt-16 relative z-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FeaturedCarousel games={featured} />
        </div>
      </section>

      <TrendingSection />

      <CategoryShowcase categories={categories} />

      <RecentlyAdded />

      <StatsSection />
    </>
  );
}
