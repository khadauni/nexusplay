import { z } from 'zod';

// Login schema
export const loginSchema = z.object({
  username: z.string().min(1, 'Username is required'),
  password: z.string().min(1, 'Password is required'),
});

export type LoginFormData = z.infer<typeof loginSchema>;

// Game form schema
export const gameFormSchema = z.object({
  title: z.string().min(1, 'Title is required').max(100, 'Title too long'),
  slug: z
    .string()
    .min(1, 'Slug is required')
    .regex(/^[a-z0-9-]+$/, 'Slug must be lowercase with hyphens only'),
  description: z
    .string()
    .min(10, 'Description must be at least 10 characters')
    .max(2000, 'Description too long'),
  shortDescription: z
    .string()
    .min(10, 'Short description must be at least 10 characters')
    .max(200, 'Short description too long'),
  instructions: z.string().min(1, 'Instructions are required'),
  categories: z
    .array(z.string())
    .min(1, 'Select at least one category'),
  tags: z.array(z.string()),
  gameType: z.enum(['2d', '3d']),
  developer: z.string().min(1, 'Developer name is required'),
  version: z.string().min(1, 'Version is required'),
  controls: z.object({
    type: z
      .array(z.enum(['keyboard', 'mouse', 'touch', 'gamepad']))
      .min(1, 'Select at least one control type'),
    keyboardControls: z.record(z.string(), z.string()).optional(),
  }),
  minWidth: z.number().optional(),
  aspectRatio: z.string().optional(),
  featured: z.boolean(),
  isNew: z.boolean(),
  isTrending: z.boolean(),
});

export type GameFormData = z.infer<typeof gameFormSchema>;

// Category form schema
export const categoryFormSchema = z.object({
  name: z.string().min(1, 'Name is required').max(50, 'Name too long'),
  slug: z
    .string()
    .min(1, 'Slug is required')
    .regex(/^[a-z0-9-]+$/, 'Slug must be lowercase with hyphens only'),
  description: z
    .string()
    .min(10, 'Description must be at least 10 characters')
    .max(500, 'Description too long'),
  icon: z.string().min(1, 'Icon is required'),
  color: z
    .string()
    .regex(/^#[0-9A-Fa-f]{6}$/, 'Must be a valid hex color'),
});

export type CategoryFormData = z.infer<typeof categoryFormSchema>;
