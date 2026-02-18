'use client';

import { useState, useEffect, use } from 'react';
import { useRouter } from 'next/navigation';
import { CategoryForm } from '@/components/admin/CategoryForm';
import type { Category } from '@/types/game';

export default function EditCategoryPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const [category, setCategory] = useState<Category | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/admin/categories/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error('Category not found');
        return res.json();
      })
      .then((data) => setCategory(data))
      .catch(() => router.push('/admin/categories'))
      .finally(() => setLoading(false));
  }, [id, router]);

  if (loading || !category) {
    return (
      <div className="space-y-4">
        <h1 className="text-2xl font-bold text-white">Edit Category</h1>
        <div className="h-96 rounded-xl border border-white/[0.06] bg-white/[0.02] animate-pulse" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Edit Category</h1>
        <p className="text-sm text-white/40 mt-1">
          Update &ldquo;{category.name}&rdquo;
        </p>
      </div>
      <CategoryForm initialData={category} />
    </div>
  );
}
