import { useRef, useState } from 'react';
import icUpload from '../../assets/icons/common/upload.svg';
import { ReactSVG } from 'react-svg';

export function QuickUploadCard() {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [isDragActive, setIsDragActive] = useState(false);
    const [files, setFiles] = useState<File[]>([]);

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            setFiles(Array.from(e.target.files));
        }
    };

    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            setFiles(Array.from(e.dataTransfer.files));
            e.dataTransfer.clearData();
        }
    };

    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragActive(true);
    };

    const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragActive(false);
    };

    const handleClick = () => {
        fileInputRef.current?.click();
    };

    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h4 className="text-base font-semibold text-slate-900">Quick Upload</h4>
            <p className="text-sm text-slate-500">
                Start a new analysis by uploading documents
            </p>

            <div
                className={`mt-4 flex flex-col items-center justify-center rounded-xl border-2 border-dashed p-8 text-center transition cursor-pointer ${isDragActive
                    ? 'border-primary-300 bg-primary-50'
                    : 'border-slate-300 hover:border-primary-200 hover:bg-slate-50'
                    }`}
                onClick={handleClick}
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
            >
                <input
                    type="file"
                    multiple
                    ref={fileInputRef}
                    onChange={handleFileSelect}
                    className="hidden"
                    accept=".pdf,.xls,.xlsx,.csv,image/*"
                />
                <ReactSVG
                    src={icUpload}
                    beforeInjection={(svg) => {
                        svg.setAttribute('width', '40px');
                        svg.setAttribute('height', '40px');
                    }}
                />
                <p className="mt-3 text-sm font-medium text-slate-700">
                    Drag files here or click to upload
                </p>
                <p className="mt-1 text-xs text-slate-500">
                    Support for PDF, Excel, CSV, and image files
                </p>
            </div>

            {files.length > 0 && (
                <ul className="mt-4 space-y-1 text-sm text-slate-600">
                    {files.map((file, idx) => (
                        <li key={idx} className="truncate">
                            📄 {file.name} <span className="text-slate-400">({(file.size / 1024).toFixed(1)} KB)</span>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
