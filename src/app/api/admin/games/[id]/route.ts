import { NextRequest, NextResponse } from 'next/server';
import { getGameById, updateGame, deleteGame } from '@/lib/admin/dataManager';
import {
  extractGameBundle,
  saveGameImage,
  getImageExtension,
  deleteGameFiles,
  ensureDirectories,
} from '@/lib/admin/fileManager';
import { gameFormSchema } from '@/lib/admin/schemas';

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(request: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params;
    const game = getGameById(id);
    if (!game) {
      return NextResponse.json({ error: 'Game not found' }, { status: 404 });
    }
    return NextResponse.json(game);
  } catch (error) {
    console.error('Failed to get game:', error);
    return NextResponse.json({ error: 'Failed to load game' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest, context: RouteContext) {
  try {
    ensureDirectories();
    const { id } = await context.params;
    const existing = getGameById(id);
    if (!existing) {
      return NextResponse.json({ error: 'Game not found' }, { status: 404 });
    }

    const formData = await request.formData();
    const metadataStr = formData.get('metadata') as string;
    if (!metadataStr) {
      return NextResponse.json({ error: 'Metadata is required' }, { status: 400 });
    }

    const metadata = JSON.parse(metadataStr);
    const validation = gameFormSchema.partial().safeParse(metadata);
    if (!validation.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: validation.error.flatten() },
        { status: 400 }
      );
    }

    const data = validation.data;
    const files: {
      bundlePath?: string;
      bundleSize?: number;
      thumbnail?: string;
      coverImage?: string;
    } = {};

    // Process new ZIP bundle if provided
    const zipFile = formData.get('bundle') as File | null;
    if (zipFile) {
      const zipBuffer = Buffer.from(await zipFile.arrayBuffer());
      const slug = data.slug || existing.slug;
      const bundleResult = extractGameBundle(zipBuffer, slug);
      files.bundlePath = bundleResult.bundlePath;
      files.bundleSize = bundleResult.bundleSize;
    }

    // Process new images if provided
    const thumbnailFile = formData.get('thumbnail') as File | null;
    if (thumbnailFile) {
      const thumbBuffer = Buffer.from(await thumbnailFile.arrayBuffer());
      const ext = getImageExtension(thumbnailFile.type);
      const slug = data.slug || existing.slug;
      const result = saveGameImage(thumbBuffer, slug, 'thumb', ext);
      files.thumbnail = result.path;
    }

    const coverFile = formData.get('cover') as File | null;
    if (coverFile) {
      const coverBuffer = Buffer.from(await coverFile.arrayBuffer());
      const ext = getImageExtension(coverFile.type);
      const slug = data.slug || existing.slug;
      const result = saveGameImage(coverBuffer, slug, 'cover', ext);
      files.coverImage = result.path;
    }

    const updated = updateGame(id, data, Object.keys(files).length > 0 ? files : undefined);
    if (!updated) {
      return NextResponse.json({ error: 'Failed to update game' }, { status: 500 });
    }

    return NextResponse.json(updated);
  } catch (error) {
    console.error('Failed to update game:', error);
    const message = error instanceof Error ? error.message : 'Failed to update game';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params;
    const game = getGameById(id);
    if (!game) {
      return NextResponse.json({ error: 'Game not found' }, { status: 404 });
    }

    // Delete files
    deleteGameFiles(game.slug);

    // Delete from data
    const success = deleteGame(id);
    if (!success) {
      return NextResponse.json({ error: 'Failed to delete game' }, { status: 500 });
    }

    return NextResponse.json({ message: 'Game deleted successfully' });
  } catch (error) {
    console.error('Failed to delete game:', error);
    return NextResponse.json({ error: 'Failed to delete game' }, { status: 500 });
  }
}
