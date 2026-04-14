import { useCallback, useEffect, useRef, useState } from 'react';
import { Upload, X, CheckCircle, AlertCircle, Image as ImageIcon, Loader2 } from 'lucide-react';
import { cn } from '@/shared/cn';
import axios from 'axios';
import { storageUrl } from '@/shared/lib';

interface UploadedFile {
    path: string;
    name: string;
    size: number;
    preview?: string;
}

interface FileUploadProgress {
    file: File;
    progress: number;
    status: 'uploading' | 'done' | 'error';
    result?: UploadedFile;
    error?: string;
}

interface FileUploadProps {
    folder: string;
    multiple?: boolean;
    value?: string[];
    onChange: (paths: string[]) => void;
    accept?: string;
    maxSize?: number;
    label?: string;
    hint?: string;
    className?: string;
}

export function FileUpload({
    folder,
    multiple = false,
    value,
    onChange,
    accept = 'image/jpeg,image/png,image/gif,image/webp',
    maxSize = 20,
    label,
    hint,
    className,
}: FileUploadProps) {
    const inputRef = useRef<HTMLInputElement>(null);
    const pathsRef = useRef<string[]>([]);
    const [uploads, setUploads] = useState<FileUploadProgress[]>([]);
    const [dragOver, setDragOver] = useState(false);
    const paths = Array.isArray(value) ? value : [];

    useEffect(() => {
        pathsRef.current = paths;
    }, [paths]);

    const uploadFile = useCallback(async (file: File) => {
        const id = `${file.name}-${Date.now()}`;

        setUploads((prev) => [
            ...prev,
            { file, progress: 0, status: 'uploading' },
        ]);

        const formData = new FormData();
        formData.append('file', file);
        formData.append('folder', folder);

        try {
            const response = await axios.post(route('uploads.store'), formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
                onUploadProgress: (event) => {
                    const percent = event.total ? Math.round((event.loaded * 100) / event.total) : 0;
                    setUploads((prev) =>
                        prev.map((u) =>
                            u.file === file ? { ...u, progress: percent } : u
                        )
                    );
                },
            });

            const result: UploadedFile = response.data;

            setUploads((prev) =>
                prev.map((u) =>
                    u.file === file ? { ...u, progress: 100, status: 'done', result } : u
                )
            );

            if (multiple) {
                const nextPaths = pathsRef.current.includes(result.path)
                    ? pathsRef.current
                    : [...pathsRef.current, result.path];

                pathsRef.current = nextPaths;
                onChange(nextPaths);
            } else {
                pathsRef.current = [result.path];
                onChange([result.path]);
            }
        } catch (err: any) {
            setUploads((prev) =>
                prev.map((u) =>
                    u.file === file
                        ? { ...u, status: 'error', error: err?.response?.data?.message || 'Ошибка загрузки' }
                        : u
                )
            );
        }
    }, [folder, multiple, onChange]);

    const handleFiles = useCallback((files: FileList | File[]) => {
        const fileArray = Array.from(files);
        fileArray.forEach((file) => {
            if (file.size > maxSize * 1024 * 1024) {
                setUploads((prev) => [
                    ...prev,
                    { file, progress: 0, status: 'error', error: `Файл больше ${maxSize} МБ` },
                ]);
                return;
            }
            uploadFile(file);
        });
    }, [maxSize, uploadFile]);

    const handleDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setDragOver(false);
        if (e.dataTransfer.files.length) {
            handleFiles(e.dataTransfer.files);
        }
    }, [handleFiles]);

    const removeFile = (index: number) => {
        const newPaths = paths.filter((_, i) => i !== index);
        onChange(newPaths);
    };

    const removeUpload = (index: number) => {
        setUploads((prev) => prev.filter((_, i) => i !== index));
    };

    const isImage = (path: string) => /\.(jpg|jpeg|png|gif|webp)$/i.test(path);

    return (
        <div className={cn('space-y-3', className)}>
            {/* Drop zone */}
            <div
                onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                onDrop={handleDrop}
                onClick={() => inputRef.current?.click()}
                className={cn(
                    'group relative flex cursor-pointer flex-col items-center gap-3 rounded-2xl border-2 border-dashed px-6 py-10 transition-all duration-300',
                    dragOver
                        ? 'border-brand bg-brand/[0.08] shadow-[0_0_30px_rgba(68,134,148,0.15)]'
                        : 'border-white/10 bg-white/[0.02] hover:border-brand/30 hover:bg-white/[0.04]'
                )}
            >
                <div className={cn(
                    'flex h-14 w-14 items-center justify-center rounded-full transition-all duration-300',
                    dragOver ? 'bg-brand/20 text-brand' : 'bg-white/[0.06] text-white/30 group-hover:bg-brand/10 group-hover:text-brand/60'
                )}>
                    <Upload size={24} />
                </div>

                <div className="text-center">
                    <p className="font-mono text-sm text-white/60">
                        {dragOver ? 'Отпустите файлы для загрузки' : (label || 'Перетащите файлы сюда или нажмите')}
                    </p>
                    {hint && (
                        <p className="mt-1 font-mono text-xs text-white/30">{hint}</p>
                    )}
                    {!hint && (
                        <p className="mt-1 font-mono text-xs text-white/30">
                            JPG, PNG, WebP до {maxSize} МБ {multiple ? '(несколько файлов)' : ''}
                        </p>
                    )}
                </div>

                <input
                    ref={inputRef}
                    type="file"
                    className="hidden"
                    accept={accept}
                    multiple={multiple}
                    onChange={(e) => {
                        if (e.target.files?.length) {
                            handleFiles(e.target.files);
                            e.target.value = '';
                        }
                    }}
                />
            </div>

            {/* Upload progress */}
            {uploads.filter((u) => u.status !== 'done' || !paths.includes(u.result?.path ?? '')).length > 0 && (
                <div className="space-y-2">
                    {uploads.map((upload, i) => {
                        if (upload.status === 'done') return null;
                        return (
                            <div
                                key={i}
                                className={cn(
                                    'flex items-center gap-3 rounded-xl border p-3 transition-all',
                                    upload.status === 'error'
                                        ? 'border-red-500/20 bg-red-500/[0.06]'
                                        : 'border-white/[0.08] bg-white/[0.03]'
                                )}
                            >
                                {upload.status === 'uploading' && (
                                    <Loader2 size={16} className="shrink-0 animate-spin text-brand" />
                                )}
                                {upload.status === 'error' && (
                                    <AlertCircle size={16} className="shrink-0 text-red-400" />
                                )}

                                <div className="min-w-0 flex-1">
                                    <p className="truncate font-mono text-xs text-white/60">
                                        {upload.file.name}
                                    </p>

                                    {upload.status === 'uploading' && (
                                        <div className="mt-1.5 flex items-center gap-3">
                                            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/[0.08]">
                                                <div
                                                    className="h-full rounded-full bg-brand transition-all duration-300"
                                                    style={{ width: `${upload.progress}%` }}
                                                />
                                            </div>
                                            <span className="shrink-0 font-mono text-xs text-brand">
                                                {upload.progress}%
                                            </span>
                                        </div>
                                    )}

                                    {upload.status === 'error' && (
                                        <p className="mt-0.5 font-mono text-xs text-red-400/80">
                                            {upload.error}
                                        </p>
                                    )}
                                </div>

                                    {upload.status === 'error' && (
                                        <button
                                            type="button"
                                            onClick={() => removeUpload(i)}
                                            className="shrink-0 rounded-lg p-1.5 text-white/30 transition hover:bg-white/[0.06] hover:text-white/60"
                                        >
                                        <X size={14} />
                                    </button>
                                )}
                            </div>
                        );
                    })}
                </div>
            )}

            {/* Uploaded previews */}
            {paths.length > 0 && (
                <div className={cn(
                    'grid gap-3',
                    paths.length === 1 ? 'grid-cols-1' : 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4'
                )}>
                    {paths.map((path, i) => (
                        <div
                            key={`${path}-${i}`}
                            className="group relative overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.03] transition hover:border-white/15"
                        >
                            {isImage(path) ? (
                                <img
                                    src={storageUrl(path)}
                                    alt={`Загруженное изображение ${i + 1}`}
                                    className="h-40 w-full object-cover"
                                />
                            ) : (
                                <div className="flex h-40 w-full flex-col items-center justify-center gap-2 text-white/30">
                                    <ImageIcon size={24} />
                                    <span className="font-mono text-xs">Файл</span>
                                </div>
                            )}

                            {/* Overlay with status */}
                            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-3 pb-2 pt-6">
                                <div className="flex items-center gap-1.5">
                                    <CheckCircle size={12} className="text-emerald-400" />
                                    <span className="font-mono text-[10px] text-emerald-400/80">Загружено</span>
                                </div>
                            </div>

                            {/* Remove button */}
                            <button
                                type="button"
                                onClick={() => removeFile(i)}
                                className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-black/60 text-white/60 opacity-0 backdrop-blur-sm transition-all group-hover:opacity-100 hover:bg-red-500/80 hover:text-white"
                            >
                                <X size={14} />
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

/* Single file variant — for cover images, avatars */
interface SingleFileUploadProps {
    folder: string;
    value: string;
    onChange: (path: string) => void;
    accept?: string;
    maxSize?: number;
    label?: string;
    hint?: string;
    previewHeight?: string;
    className?: string;
}

export function SingleFileUpload({
    folder,
    value,
    onChange,
    accept = 'image/jpeg,image/png,image/gif,image/webp',
    maxSize = 20,
    label,
    hint,
    previewHeight = 'h-56',
    className,
}: SingleFileUploadProps) {
    return (
        <FileUpload
            folder={folder}
            multiple={false}
            value={value ? [value] : []}
            onChange={(paths) => onChange(paths[0] ?? '')}
            accept={accept}
            maxSize={maxSize}
            label={label}
            hint={hint}
            className={className}
        />
    );
}
