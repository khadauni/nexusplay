import fs from 'fs';
import path from 'path';
import AdmZip from 'adm-zip';

const PUBLIC_DIR = path.join(process.cwd(), 'public');
const GAMES_DIR = path.join(PUBLIC_DIR, 'games');
const IMAGES_DIR = path.join(PUBLIC_DIR, 'images', 'games');

const MAX_ZIP_SIZE = 50 * 1024 * 1024; // 50MB

interface ExtractResult {
  bundlePath: string;
  bundleSize: number;
}

interface ImageSaveResult {
  path: string;
}

// ─── ZIP Bundle Management ──────────────────────────────────────────────────

export function extractGameBundle(
  zipBuffer: Buffer,
  slug: string
): ExtractResult {
  // Validate size
  if (zipBuffer.length > MAX_ZIP_SIZE) {
    throw new Error(`ZIP file exceeds maximum size of ${MAX_ZIP_SIZE / 1024 / 1024}MB`);
  }

  const zip = new AdmZip(zipBuffer);
  const entries = zip.getEntries();

  // Validate that index.html exists (at root or one level deep)
  const hasIndex = entries.some((entry) => {
    const name = entry.entryName;
    return (
      name === 'index.html' ||
      name.match(/^[^/]+\/index\.html$/) !== null
    );
  });

  if (!hasIndex) {
    throw new Error(
      'ZIP archive must contain an index.html file at the root or one directory level deep'
    );
  }

  // Determine if files are in a subdirectory
  const isNested = !entries.some((e) => e.entryName === 'index.html');
  let prefix = '';
  if (isNested) {
    const indexEntry = entries.find((e) => e.entryName.endsWith('/index.html'));
    if (indexEntry) {
      prefix = indexEntry.entryName.split('/')[0] + '/';
    }
  }

  // Create target directory
  const targetDir = path.join(GAMES_DIR, slug);
  if (fs.existsSync(targetDir)) {
    fs.rmSync(targetDir, { recursive: true, force: true });
  }
  fs.mkdirSync(targetDir, { recursive: true });

  // Extract files
  let totalSize = 0;
  entries.forEach((entry) => {
    if (entry.isDirectory) return;

    let relativePath = entry.entryName;
    if (prefix && relativePath.startsWith(prefix)) {
      relativePath = relativePath.substring(prefix.length);
    }

    // Security: prevent path traversal
    if (relativePath.includes('..') || path.isAbsolute(relativePath)) {
      return;
    }

    const targetPath = path.join(targetDir, relativePath);
    const targetDirPath = path.dirname(targetPath);

    if (!fs.existsSync(targetDirPath)) {
      fs.mkdirSync(targetDirPath, { recursive: true });
    }

    fs.writeFileSync(targetPath, entry.getData());
    totalSize += entry.header.size;
  });

  // Verify index.html was extracted
  if (!fs.existsSync(path.join(targetDir, 'index.html'))) {
    fs.rmSync(targetDir, { recursive: true, force: true });
    throw new Error('Failed to extract index.html from ZIP archive');
  }

  return {
    bundlePath: `/games/${slug}/index.html`,
    bundleSize: totalSize,
  };
}

// ─── Image Management ───────────────────────────────────────────────────────

export function saveGameImage(
  imageBuffer: Buffer,
  slug: string,
  type: 'thumb' | 'cover',
  ext: string
): ImageSaveResult {
  const imageDir = path.join(IMAGES_DIR, slug);
  if (!fs.existsSync(imageDir)) {
    fs.mkdirSync(imageDir, { recursive: true });
  }

  const filename = `${type}.${ext}`;
  const filePath = path.join(imageDir, filename);
  fs.writeFileSync(filePath, imageBuffer);

  return {
    path: `/images/games/${slug}/${filename}`,
  };
}

// ─── Cleanup ────────────────────────────────────────────────────────────────

export function deleteGameFiles(slug: string): void {
  // Delete game bundle
  const gameDir = path.join(GAMES_DIR, slug);
  if (fs.existsSync(gameDir)) {
    fs.rmSync(gameDir, { recursive: true, force: true });
  }

  // Delete game images
  const imageDir = path.join(IMAGES_DIR, slug);
  if (fs.existsSync(imageDir)) {
    fs.rmSync(imageDir, { recursive: true, force: true });
  }
}

// ─── Utilities ──────────────────────────────────────────────────────────────

export function getImageExtension(mimeType: string): string {
  const map: Record<string, string> = {
    'image/png': 'png',
    'image/jpeg': 'jpg',
    'image/jpg': 'jpg',
    'image/webp': 'webp',
    'image/gif': 'gif',
    'image/svg+xml': 'svg',
  };
  return map[mimeType] || 'png';
}

export function ensureDirectories(): void {
  [GAMES_DIR, IMAGES_DIR].forEach((dir) => {
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
  });
}
