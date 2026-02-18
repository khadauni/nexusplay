'use client';

import { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { cn } from '@/lib/utils';

interface FileUploadProps {
  accept?: Record<string, string[]>;
  maxSize?: number;
  onFile: (file: File) => void;
  currentFile?: string | null;
  label: string;
  description?: string;
  error?: string;
  variant?: 'zip' | 'image';
}

export function FileUpload({
  accept,
  maxSize = 50 * 1024 * 1024,
  onFile,
  currentFile,
  label,
  description,
  error,
  variant = 'image',
}: FileUploadProps) {
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles.length > 0) {
        onFile(acceptedFiles[0]);
      }
    },
    [onFile]
  );

  const { getRootProps, getInputProps, isDragActive, acceptedFiles } =
    useDropzone({
      onDrop,
      accept,
      maxSize,
      multiple: false,
    });

  const fileName = acceptedFiles[0]?.name || currentFile;
  const fileSize = acceptedFiles[0]?.size;

  return (
    <div className="space-y-1.5">
      <label className="block text-sm font-medium text-white/90">{label}</label>
      {description && <p className="text-xs text-white/40">{description}</p>}

      <div
        {...getRootProps()}
        className={cn(
          'border-2 border-dashed rounded-xl p-6 text-center cursor-pointer',
          'transition-all duration-200',
          isDragActive
            ? 'border-brand-500/60 bg-brand-500/[0.05]'
            : error
              ? 'border-red-400/40 bg-red-400/[0.02]'
              : 'border-white/[0.08] bg-white/[0.02] hover:border-white/[0.15] hover:bg-white/[0.03]'
        )}
      >
        <input {...getInputProps()} />

        {fileName ? (
          <div className="space-y-1">
            <div className="text-2xl">
              {variant === 'zip' ? '📦' : '🖼️'}
            </div>
            <p className="text-sm text-white/80 font-medium truncate max-w-xs mx-auto">
              {fileName}
            </p>
            {fileSize && (
              <p className="text-xs text-white/40">
                {(fileSize / 1024 / 1024).toFixed(2)} MB
              </p>
            )}
            <p className="text-xs text-brand-400">Click or drop to replace</p>
          </div>
        ) : (
          <div className="space-y-2">
            <div className="text-3xl opacity-40">
              {variant === 'zip' ? '📦' : '🖼️'}
            </div>
            <p className="text-sm text-white/50">
              {isDragActive ? 'Drop file here...' : 'Click or drag file to upload'}
            </p>
            <p className="text-xs text-white/30">
              Max {(maxSize / 1024 / 1024).toFixed(0)}MB
            </p>
          </div>
        )}
      </div>

      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  );
}
