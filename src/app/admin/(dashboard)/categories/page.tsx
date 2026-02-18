'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { DataTable, Modal, type Column } from '@/components/admin/ui';
import type { Category } from '@/types/game';

export default function AdminCategoriesPage() {
  const router = useRouter();
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteModal, setDeleteModal] = useState<{
    open: boolean;
    category: Category | null;
    loading: boolean;
  }>({ open: false, category: null, loading: false });

  const fetchCategories = () => {
    setLoading(true);
    fetch('/api/admin/categories')
      .then((res) => res.json())
      .then((data) => setCategories(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleDelete = async () => {
    if (!deleteModal.category) return;
    setDeleteModal((s) => ({ ...s, loading: true }));

    try {
      const res = await fetch(
        `/api/admin/categories/${deleteModal.category.id}`,
        { method: 'DELETE' }
      );
      if (!res.ok) throw new Error('Failed to delete category');

      toast.success(`"${deleteModal.category.name}" deleted`);
      setDeleteModal({ open: false, category: null, loading: false });
      fetchCategories();
      router.refresh();
    } catch {
      toast.error('Failed to delete category');
      setDeleteModal((s) => ({ ...s, loading: false }));
    }
  };

  const columns: Column<Record<string, unknown>>[] = [
    {
      key: 'name',
      header: 'Category',
      sortable: true,
      render: (item) => {
        const cat = item as unknown as Category;
        return (
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center text-xl"
              style={{ backgroundColor: `${cat.color}15` }}
            >
              {cat.icon}
            </div>
            <div>
              <p className="text-sm font-medium text-white/90">{cat.name}</p>
              <p className="text-xs text-white/40">/{cat.slug}</p>
            </div>
          </div>
        );
      },
    },
    {
      key: 'description',
      header: 'Description',
      render: (item) => {
        const cat = item as unknown as Category;
        return (
          <span className="text-sm text-white/50 line-clamp-1 max-w-xs">
            {cat.description}
          </span>
        );
      },
    },
    {
      key: 'color',
      header: 'Color',
      render: (item) => {
        const cat = item as unknown as Category;
        return (
          <div className="flex items-center gap-2">
            <div
              className="w-5 h-5 rounded-full border border-white/10"
              style={{ backgroundColor: cat.color }}
            />
            <span className="text-xs text-white/40 font-mono">{cat.color}</span>
          </div>
        );
      },
    },
    {
      key: 'gameCount',
      header: 'Games',
      sortable: true,
      render: (item) => {
        const cat = item as unknown as Category;
        return (
          <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-white/[0.05] text-white/60">
            {cat.gameCount}
          </span>
        );
      },
    },
  ];

  if (loading) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-white">Categories</h1>
        <div className="h-96 rounded-xl border border-white/[0.06] bg-white/[0.02] animate-pulse" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Categories</h1>
          <p className="text-sm text-white/40 mt-1">
            Manage game categories ({categories.length} total)
          </p>
        </div>
        <Link
          href="/admin/categories/new"
          className="px-4 py-2.5 rounded-lg text-sm font-medium text-white bg-gradient-to-r from-brand-500 to-accent-electric hover:opacity-90 transition-all shadow-lg shadow-brand-500/20"
        >
          + New Category
        </Link>
      </div>

      <DataTable
        data={categories as unknown as Record<string, unknown>[]}
        columns={columns}
        searchKey="name"
        emptyMessage="No categories yet. Click 'New Category' to create one."
        actions={(item) => {
          const cat = item as unknown as Category;
          return (
            <>
              <Link
                href={`/admin/categories/${cat.id}/edit`}
                className="px-3 py-1.5 rounded-lg text-xs font-medium text-white/60 hover:text-white hover:bg-white/[0.05] border border-white/[0.06] transition-all"
              >
                Edit
              </Link>
              <button
                onClick={() =>
                  setDeleteModal({ open: true, category: cat, loading: false })
                }
                className="px-3 py-1.5 rounded-lg text-xs font-medium text-red-400/60 hover:text-red-400 hover:bg-red-500/[0.05] border border-red-500/[0.1] transition-all"
              >
                Delete
              </button>
            </>
          );
        }}
      />

      <Modal
        isOpen={deleteModal.open}
        onClose={() =>
          setDeleteModal({ open: false, category: null, loading: false })
        }
        onConfirm={handleDelete}
        title="Delete Category"
        description={`Are you sure you want to delete "${deleteModal.category?.name}"? Games in this category won't be deleted but will lose this category tag.`}
        confirmLabel="Delete Category"
        variant="danger"
        loading={deleteModal.loading}
      />
    </div>
  );
}
