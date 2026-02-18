'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import {
  FormField,
  Input,
  Textarea,
  Toggle,
  FileUpload,
  MultiSelect,
  TagInput,
  KeyboardControlsEditor,
} from './ui';
import { gameFormSchema, type GameFormData } from '@/lib/admin/schemas';
import type { Game, Category } from '@/types/game';

interface GameFormProps {
  initialData?: Game;
  categories: Category[];
}

const CONTROL_TYPES = [
  { value: 'keyboard', label: '⌨️ Keyboard' },
  { value: 'mouse', label: '🖱️ Mouse' },
  { value: 'touch', label: '📱 Touch' },
  { value: 'gamepad', label: '🎮 Gamepad' },
];

const GAME_TYPES = [
  { value: '2d', label: '2D' },
  { value: '3d', label: '3D' },
];

export function GameForm({ initialData, categories }: GameFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [bundleFile, setBundleFile] = useState<File | null>(null);
  const [thumbnailFile, setThumbnailFile] = useState<File | null>(null);
  const [coverFile, setCoverFile] = useState<File | null>(null);

  const isEditing = !!initialData;

  const {
    register,
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<GameFormData>({
    resolver: zodResolver(gameFormSchema),
    defaultValues: initialData
      ? {
          title: initialData.title,
          slug: initialData.slug,
          description: initialData.description,
          shortDescription: initialData.shortDescription,
          instructions: initialData.instructions,
          categories: initialData.categories,
          tags: initialData.tags,
          gameType: initialData.gameType,
          developer: initialData.developer,
          version: initialData.version,
          controls: {
            type: initialData.controls.type,
            keyboardControls: initialData.controls.keyboardControls || {},
          },
          minWidth: initialData.minWidth,
          aspectRatio: initialData.aspectRatio,
          featured: initialData.featured,
          isNew: initialData.isNew,
          isTrending: initialData.isTrending,
        }
      : {
          title: '',
          slug: '',
          description: '',
          shortDescription: '',
          instructions: '',
          categories: [],
          tags: [],
          gameType: '2d',
          developer: '',
          version: '1.0.0',
          controls: { type: ['keyboard'], keyboardControls: {} },
          featured: false,
          isNew: true,
          isTrending: false,
        },
  });

  const title = watch('title');

  // Auto-generate slug from title
  const generateSlug = useCallback(
    (t: string) => {
      if (!isEditing) {
        const slug = t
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
    generateSlug(title);
  }, [title, generateSlug]);

  const categoryOptions = categories.map((c) => ({
    value: c.slug,
    label: c.name,
  }));

  const onSubmit = async (data: GameFormData) => {
    if (!isEditing && !bundleFile) {
      toast.error('Game bundle ZIP file is required');
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('metadata', JSON.stringify(data));
      if (bundleFile) formData.append('bundle', bundleFile);
      if (thumbnailFile) formData.append('thumbnail', thumbnailFile);
      if (coverFile) formData.append('cover', coverFile);

      const url = isEditing
        ? `/api/admin/games/${initialData.id}`
        : '/api/admin/games';
      const method = isEditing ? 'PUT' : 'POST';

      const res = await fetch(url, { method, body: formData });
      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.error || 'Failed to save game');
      }

      toast.success(isEditing ? 'Game updated!' : 'Game created!');
      router.push('/admin/games');
      router.refresh();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : 'Failed to save game'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main content - 2/3 */}
        <div className="lg:col-span-2 space-y-6">
          {/* Basic Info */}
          <section className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-6 space-y-5">
            <h2 className="text-lg font-semibold text-white">Basic Information</h2>

            <FormField label="Title" required error={errors.title?.message}>
              <Input
                {...register('title')}
                placeholder="Enter game title"
                error={!!errors.title}
              />
            </FormField>

            <FormField
              label="Slug"
              description="URL-friendly identifier (auto-generated from title)"
              required
              error={errors.slug?.message}
            >
              <Input
                {...register('slug')}
                placeholder="game-slug"
                error={!!errors.slug}
              />
            </FormField>

            <FormField
              label="Short Description"
              required
              error={errors.shortDescription?.message}
            >
              <Input
                {...register('shortDescription')}
                placeholder="Brief description (shown in cards)"
                error={!!errors.shortDescription}
              />
            </FormField>

            <FormField
              label="Full Description"
              required
              error={errors.description?.message}
            >
              <Textarea
                {...register('description')}
                placeholder="Detailed game description..."
                rows={5}
                error={!!errors.description}
              />
            </FormField>

            <FormField
              label="Instructions"
              required
              error={errors.instructions?.message}
            >
              <Textarea
                {...register('instructions')}
                placeholder="How to play the game..."
                rows={4}
                error={!!errors.instructions}
              />
            </FormField>
          </section>

          {/* Classification */}
          <section className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-6 space-y-5">
            <h2 className="text-lg font-semibold text-white">Classification</h2>

            <FormField
              label="Categories"
              required
              error={errors.categories?.message}
            >
              <Controller
                name="categories"
                control={control}
                render={({ field }) => (
                  <MultiSelect
                    options={categoryOptions}
                    value={field.value}
                    onChange={field.onChange}
                    placeholder="Select categories..."
                    error={!!errors.categories}
                  />
                )}
              />
            </FormField>

            <FormField label="Tags">
              <Controller
                name="tags"
                control={control}
                render={({ field }) => (
                  <TagInput
                    tags={field.value}
                    onChange={field.onChange}
                    placeholder="Add tags..."
                  />
                )}
              />
            </FormField>

            <FormField label="Game Type" required error={errors.gameType?.message}>
              <div className="flex gap-2">
                {GAME_TYPES.map((type) => (
                  <Controller
                    key={type.value}
                    name="gameType"
                    control={control}
                    render={({ field }) => (
                      <button
                        type="button"
                        onClick={() => field.onChange(type.value)}
                        className={`px-4 py-2 rounded-lg text-sm font-medium border transition-all ${
                          field.value === type.value
                            ? 'bg-brand-500/20 border-brand-500/40 text-brand-400'
                            : 'border-white/[0.08] text-white/50 hover:border-white/[0.15]'
                        }`}
                      >
                        {type.label}
                      </button>
                    )}
                  />
                ))}
              </div>
            </FormField>
          </section>

          {/* Files */}
          <section className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-6 space-y-5">
            <h2 className="text-lg font-semibold text-white">Game Files</h2>

            <FileUpload
              label="Game Bundle (ZIP)"
              description="ZIP archive containing index.html and game assets. Max 50MB."
              variant="zip"
              accept={{ 'application/zip': ['.zip'], 'application/x-zip-compressed': ['.zip'] }}
              maxSize={50 * 1024 * 1024}
              onFile={setBundleFile}
              currentFile={initialData?.bundlePath}
              error={!isEditing && !bundleFile ? undefined : undefined}
            />

            <div className="grid grid-cols-2 gap-4">
              <FileUpload
                label="Thumbnail"
                description="Card thumbnail image"
                variant="image"
                accept={{ 'image/*': ['.png', '.jpg', '.jpeg', '.webp', '.svg'] }}
                maxSize={5 * 1024 * 1024}
                onFile={setThumbnailFile}
                currentFile={initialData?.thumbnail}
              />

              <FileUpload
                label="Cover Image"
                description="Large banner image"
                variant="image"
                accept={{ 'image/*': ['.png', '.jpg', '.jpeg', '.webp', '.svg'] }}
                maxSize={10 * 1024 * 1024}
                onFile={setCoverFile}
                currentFile={initialData?.coverImage}
              />
            </div>
          </section>

          {/* Controls */}
          <section className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-6 space-y-5">
            <h2 className="text-lg font-semibold text-white">Controls</h2>

            <FormField label="Input Types" required>
              <Controller
                name="controls.type"
                control={control}
                render={({ field }) => (
                  <div className="flex flex-wrap gap-2">
                    {CONTROL_TYPES.map((ct) => {
                      const selected = field.value.includes(
                        ct.value as 'keyboard' | 'mouse' | 'touch' | 'gamepad'
                      );
                      return (
                        <button
                          key={ct.value}
                          type="button"
                          onClick={() => {
                            if (selected) {
                              field.onChange(
                                field.value.filter((v) => v !== ct.value)
                              );
                            } else {
                              field.onChange([...field.value, ct.value]);
                            }
                          }}
                          className={`px-3 py-1.5 rounded-lg text-sm font-medium border transition-all ${
                            selected
                              ? 'bg-brand-500/20 border-brand-500/40 text-brand-400'
                              : 'border-white/[0.08] text-white/50 hover:border-white/[0.15]'
                          }`}
                        >
                          {ct.label}
                        </button>
                      );
                    })}
                  </div>
                )}
              />
            </FormField>

            <FormField
              label="Keyboard Controls"
              description="Define key-action pairs for keyboard controls"
            >
              <Controller
                name="controls.keyboardControls"
                control={control}
                render={({ field }) => (
                  <KeyboardControlsEditor
                    controls={field.value || {}}
                    onChange={field.onChange}
                  />
                )}
              />
            </FormField>
          </section>
        </div>

        {/* Sidebar - 1/3 */}
        <div className="space-y-6">
          {/* Publish */}
          <section className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-6 space-y-5 sticky top-20">
            <h2 className="text-lg font-semibold text-white">Publish</h2>

            <Controller
              name="featured"
              control={control}
              render={({ field }) => (
                <Toggle
                  checked={field.value}
                  onChange={field.onChange}
                  label="Featured"
                  description="Show in featured carousel"
                />
              )}
            />

            <Controller
              name="isNew"
              control={control}
              render={({ field }) => (
                <Toggle
                  checked={field.value}
                  onChange={field.onChange}
                  label="New"
                  description="Display NEW badge"
                />
              )}
            />

            <Controller
              name="isTrending"
              control={control}
              render={({ field }) => (
                <Toggle
                  checked={field.value}
                  onChange={field.onChange}
                  label="Trending"
                  description="Show in trending section"
                />
              )}
            />

            <div className="border-t border-white/[0.06] pt-4 space-y-4">
              <FormField label="Developer" required error={errors.developer?.message}>
                <Input
                  {...register('developer')}
                  placeholder="Studio name"
                  error={!!errors.developer}
                />
              </FormField>

              <FormField label="Version" error={errors.version?.message}>
                <Input
                  {...register('version')}
                  placeholder="1.0.0"
                  error={!!errors.version}
                />
              </FormField>
            </div>

            <div className="border-t border-white/[0.06] pt-4 flex gap-3">
              <button
                type="button"
                onClick={() => router.push('/admin/games')}
                className="flex-1 px-4 py-2.5 rounded-lg text-sm font-medium text-white/60 border border-white/[0.08] hover:bg-white/[0.03] transition-all"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex-1 px-4 py-2.5 rounded-lg text-sm font-medium text-white bg-gradient-to-r from-brand-500 to-accent-electric hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-brand-500/20"
              >
                {loading
                  ? 'Saving...'
                  : isEditing
                    ? 'Update Game'
                    : 'Create Game'}
              </button>
            </div>
          </section>
        </div>
      </div>
    </form>
  );
}
