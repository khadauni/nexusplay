'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { FormField, Input, Textarea, ColorPicker } from './ui';
import { categoryFormSchema, type CategoryFormData } from '@/lib/admin/schemas';
import type { Category } from '@/types/game';

const ICON_OPTIONS = [
  '🎯', '🧩', '🕹️', '🏎️', '⚔️', '🧠', '⚽', '🏔️',
  '🚀', '👾', '🎪', '🎲', '🎹', '🌊', '🔮', '💎',
];

interface CategoryFormProps {
  initialData?: Category;
}

export function CategoryForm({ initialData }: CategoryFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const isEditing = !!initialData;

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<CategoryFormData>({
    resolver: zodResolver(categoryFormSchema),
    defaultValues: initialData
      ? {
          name: initialData.name,
          slug: initialData.slug,
          description: initialData.description,
          icon: initialData.icon,
          color: initialData.color,
        }
      : {
          name: '',
          slug: '',
          description: '',
          icon: '🎯',
          color: '#a855f7',
        },
  });

  const name = watch('name');
  const icon = watch('icon');
  const color = watch('color');

  const generateSlug = useCallback(
    (n: string) => {
      if (!isEditing) {
        const slug = n
          .toLowerCase()
          .replace(/[^a-z0-9\s-]/g, '')
          .replace(/\s+/g, '-')
          .replace(/-+/g, '-')
          .replace(/^-|-$/g, '');
        setValue('slug', slug);
      }
    },
    [isEditing, setValue]
  );

  useEffect(() => {
    generateSlug(name);
  }, [name, generateSlug]);

  const onSubmit = async (data: CategoryFormData) => {
    setLoading(true);
    try {
      const url = isEditing
        ? `/api/admin/categories/${initialData.id}`
        : '/api/admin/categories';
      const method = isEditing ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await res.json();
      if (!res.ok) {
        throw new Error(result.error || 'Failed to save category');
      }

      toast.success(isEditing ? 'Category updated!' : 'Category created!');
      router.push('/admin/categories');
      router.refresh();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : 'Failed to save category'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="max-w-2xl space-y-8">
      {/* Preview */}
      <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-6">
        <h2 className="text-lg font-semibold text-white mb-4">Preview</h2>
        <div
          className="inline-flex items-center gap-3 px-5 py-3 rounded-xl border"
          style={{
            backgroundColor: `${color}15`,
            borderColor: `${color}30`,
          }}
        >
          <span className="text-2xl">{icon}</span>
          <div>
            <p className="text-sm font-semibold text-white">
              {name || 'Category Name'}
            </p>
            <p className="text-xs text-white/40">0 games</p>
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-6 space-y-5">
        <h2 className="text-lg font-semibold text-white">Details</h2>

        <FormField label="Name" required error={errors.name?.message}>
          <Input
            {...register('name')}
            placeholder="Category name"
            error={!!errors.name}
          />
        </FormField>

        <FormField
          label="Slug"
          description="URL-friendly identifier"
          required
          error={errors.slug?.message}
        >
          <Input
            {...register('slug')}
            placeholder="category-slug"
            error={!!errors.slug}
          />
        </FormField>

        <FormField
          label="Description"
          required
          error={errors.description?.message}
        >
          <Textarea
            {...register('description')}
            placeholder="Describe this category..."
            rows={3}
            error={!!errors.description}
          />
        </FormField>

        <FormField label="Icon" required error={errors.icon?.message}>
          <div className="grid grid-cols-8 gap-2">
            {ICON_OPTIONS.map((emoji) => (
              <button
                key={emoji}
                type="button"
                onClick={() => setValue('icon', emoji)}
                className={`w-10 h-10 rounded-lg flex items-center justify-center text-xl transition-all ${
                  icon === emoji
                    ? 'bg-brand-500/20 ring-2 ring-brand-500/50'
                    : 'bg-white/[0.03] hover:bg-white/[0.06] border border-white/[0.06]'
                }`}
              >
                {emoji}
              </button>
            ))}
          </div>
          <input type="hidden" {...register('icon')} />
        </FormField>

        <FormField label="Color" required error={errors.color?.message}>
          <ColorPicker
            value={color}
            onChange={(c) => setValue('color', c)}
            error={!!errors.color}
          />
          <input type="hidden" {...register('color')} />
        </FormField>
      </div>

      {/* Actions */}
      <div className="flex gap-3">
        <button
          type="button"
          onClick={() => router.push('/admin/categories')}
          className="px-6 py-2.5 rounded-lg text-sm font-medium text-white/60 border border-white/[0.08] hover:bg-white/[0.03] transition-all"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={loading}
          className="px-6 py-2.5 rounded-lg text-sm font-medium text-white bg-gradient-to-r from-brand-500 to-accent-electric hover:opacity-90 transition-all disabled:opacity-50 shadow-lg shadow-brand-500/20"
        >
          {loading
            ? 'Saving...'
            : isEditing
              ? 'Update Category'
              : 'Create Category'}
        </button>
      </div>
    </form>
  );
}
