import { NextRequest, NextResponse } from 'next/server';
import { getAllGamesAdmin, createGame, getGameBySlug } from '@/lib/admin/dataManager';
import { extractGameBundle, saveGameImage, getImageExtension, ensureDirectories } from '@/lib/admin/fileManager';
import { gameFormSchema } from '@/lib/admin/schemas';

export async function GET() {
  try {
    const games = getAllGamesAdmin();
    return NextResponse.json(games);
  } catch (error) {
    console.error('Failed to get games:', error);
    return NextResponse.json({ error: 'Failed to load games' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    ensureDirectories();
    const formData = await request.formData();

    // Parse metadata JSON
    const metadataStr = formData.get('metadata') as string;
    if (!metadataStr) {
      return NextResponse.json({ error: 'Metadata is required' }, { status: 400 });
    }

    const metadata = JSON.parse(metadataStr);
    const validation = gameFormSchema.safeParse(metadata);
    if (!validation.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: validation.error.flatten() },
        { status: 400 }
      );
    }

    const data = validation.data;

    // Check slug uniqueness
    const existing = getGameBySlug(data.slug);
    if (existing) {
      return NextResponse.json(
        { error: `A game with slug "${data.slug}" already exists` },
        { status: 409 }
      );
    }

    // Process ZIP bundle
    const zipFile = formData.get('bundle') as File | null;
    if (!zipFile) {
      return NextResponse.json({ error: 'Game bundle ZIP is required' }, { status: 400 });
    }

    const zipBuffer = Buffer.from(await zipFile.arrayBuffer());
    const bundleResult = extractGameBundle(zipBuffer, data.slug);

    // Process images
    let thumbnailPath = `/images/games/${data.slug}/thumb.svg`;
    let coverPath = `/images/games/${data.slug}/cover.svg`;

    const thumbnailFile = formData.get('thumbnail') as File | null;
    if (thumbnailFile) {
      const thumbBuffer = Buffer.from(await thumbnailFile.arrayBuffer());
      const ext = getImageExtension(thumbnailFile.type);
      const result = saveGameImage(thumbBuffer, data.slug, 'thumb', ext);
      thumbnailPath = result.path;
    }

    const coverFile = formData.get('cover') as File | null;
    if (coverFile) {
      const coverBuffer = Buffer.from(await coverFile.arrayBuffer());
      const ext = getImageExtension(coverFile.type);
      const result = saveGameImage(coverBuffer, data.slug, 'cover', ext);
      coverPath = result.path;
    }

    // Create game entry
    const game = createGame(data, {
      bundlePath: bundleResult.bundlePath,
      bundleSize: bundleResult.bundleSize,
      thumbnail: thumbnailPath,
      coverImage: coverPath,
    });

    return NextResponse.json(game, { status: 201 });
  } catch (error) {
    console.error('Failed to create game:', error);
    const message = error instanceof Error ? error.message : 'Failed to create game';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
