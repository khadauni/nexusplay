'use client';

import { CategoryForm } from '@/components/admin/CategoryForm';

export default function NewCategoryPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">New Category</h1>
        <p className="text-sm text-white/40 mt-1">
          Create a new game category
        </p>
      </div>
      <CategoryForm />
    </div>
  );
}
