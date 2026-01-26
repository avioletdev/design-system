import { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload } from 'lucide-react';
import { clsx } from 'clsx';

export interface DropZoneProps {
  onFileAccepted: (file: File) => void;
  disabled?: boolean;
  theme?: 'dark' | 'light' | 'sepia' | 'contrast';
}

/**
 * DropZone Component
 * 
 * A reusable file upload component with drag-and-drop support.
 * Features multiple theme variants and Lucide icon integration.
 */
export function DropZone({ onFileAccepted, disabled, theme = 'dark' }: DropZoneProps) {
  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      onFileAccepted(acceptedFiles[0]);
    }
  }, [onFileAccepted]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'text/plain': ['.txt'],
      'text/markdown': ['.md']
    },
    maxFiles: 1,
    disabled
  });

  const themeStyles = {
    dark: {
      border: 'border-gray-700 hover:border-gray-500',
      activeBorder: 'border-blue-500 bg-blue-500/10',
      icon: 'text-gray-400',
      text: 'text-gray-300',
      subtext: 'text-gray-500'
    },
    light: {
      border: 'border-gray-300 hover:border-gray-400',
      activeBorder: 'border-blue-500 bg-blue-50',
      icon: 'text-gray-500',
      text: 'text-gray-700',
      subtext: 'text-gray-500'
    },
    sepia: {
      border: 'border-[#d3cbb8] hover:border-[#b0a080]',
      activeBorder: 'border-[#8f7e60] bg-[#8f7e60]/10',
      icon: 'text-[#8f7e60]',
      text: 'text-[#433422]',
      subtext: 'text-[#8f7e60]'
    },
    contrast: {
      border: 'border-yellow-400/30 hover:border-yellow-400',
      activeBorder: 'border-yellow-400 bg-yellow-400/10',
      icon: 'text-yellow-400/70',
      text: 'text-yellow-400',
      subtext: 'text-yellow-400/70'
    }
  };

  const styles = themeStyles[theme] || themeStyles.dark;

  return (
    <div
      {...getRootProps()}
      className={clsx(
        "border-2 border-dashed rounded-xl p-12 flex flex-col items-center justify-center cursor-pointer transition-colors",
        isDragActive ? styles.activeBorder : styles.border,
        disabled && "opacity-50 cursor-not-allowed pointer-events-none"
      )}
    >
      <input {...getInputProps()} />
      <Upload className={clsx("w-12 h-12 mb-4", styles.icon)} />
      <p className={clsx("text-lg font-medium", styles.text)}>
        {isDragActive ? "Drop the file here..." : "Drag & drop PDF, MD, or TXT"}
      </p>
      <p className={clsx("text-sm mt-2", styles.subtext)}>
        Only single files supported for now
      </p>
    </div>
  );
}
