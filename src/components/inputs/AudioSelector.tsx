import React, { useState, useRef, useEffect } from 'react';
import { Volume2, ChevronDown, Music, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import clsx from 'clsx';
import { Label } from './Label';

export interface AudioSelectorProps {
    label: string;
    value: string;
    onChange: (value: string) => void;
    onUpload?: () => void;
    onPreview?: () => void;
    options: (SelectOption & { group?: string })[];
    isUploading?: boolean;
    className?: string;
    disabled?: boolean;
}

export interface SelectOption {
    value: string;
    label: string;
    group?: string;
}

/**
 * AudioSelector Component
 * 
 * A specialized component for selecting audio tracks with preview and upload support.
 * Uses a custom dropdown implementation to ensure consistent positioning.
 */
export const AudioSelector: React.FC<AudioSelectorProps> = ({
    label,
    value,
    onChange,
    onUpload,
    onPreview,
    options,
    isUploading,
    className,
    disabled
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    // Group options
    const groups = options.reduce((acc, opt) => {
        const group = opt.group || 'Other';
        if (!acc[group]) acc[group] = [];
        acc[group].push(opt);
        return acc;
    }, {} as Record<string, SelectOption[]>);

    const selectedOption = options.find(opt => opt.value === value);

    // Click outside to close
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleSelect = (val: string) => {
        if (val === 'UPLOAD_NEW') {
            onUpload?.();
        } else {
            onChange(val);
        }
        setIsOpen(false);
    };

    return (
        <div className={clsx(
            "flex items-center justify-between py-3 border-b border-stone-100 last:border-0 hover:bg-stone-50 px-2 -mx-2 rounded-lg transition-colors",
            disabled && "opacity-50 cursor-not-allowed",
            className
        )}>
            <Label className="mb-0 text-sm">{label}</Label>
            
            <div className="flex items-center gap-2">
                {/* Preview Button */}
                <button 
                    onClick={onPreview}
                    disabled={!value || disabled}
                    className="p-2 text-stone-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors disabled:opacity-50"
                    title="Preview"
                >
                    <Volume2 size={16} />
                </button>

                {/* Custom Dropdown Selector */}
                <div className="relative" ref={containerRef}>
                    <button
                        onClick={() => !disabled && setIsOpen(!isOpen)}
                        className={clsx(
                            "w-48 flex items-center justify-between px-3 py-2 bg-white border border-stone-200 text-stone-700 text-sm rounded-lg hover:border-indigo-300 transition-colors",
                            disabled ? "cursor-not-allowed" : "cursor-pointer",
                            isOpen && "border-indigo-500 ring-2 ring-indigo-100"
                        )}
                    >
                        <span className="truncate flex-1 text-left">
                            {selectedOption ? selectedOption.label : 'Select a track...'}
                        </span>
                        {isUploading ? (
                            <div className="animate-spin h-3 w-3 border-2 border-indigo-500 rounded-full border-t-transparent shrink-0" />
                        ) : (
                            <ChevronDown size={14} className={clsx("text-stone-400 transition-transform", isOpen && "rotate-180")} />
                        )}
                    </button>
                    
                    <AnimatePresence>
                        {isOpen && (
                            <motion.div
                                initial={{ opacity: 0, y: 4, scale: 0.98 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: 4, scale: 0.98 }}
                                transition={{ duration: 0.15, ease: "easeOut" }}
                                className="absolute right-0 top-full mt-2 w-64 bg-white border border-stone-200 rounded-xl shadow-xl z-[999] max-h-80 overflow-y-auto no-scrollbar py-2"
                            >
                                {Object.entries(groups).map(([group, groupOptions]) => (
                                    <div key={group} className="px-1 mb-2 last:mb-0">
                                        <div className="px-3 py-1 text-[10px] font-black text-stone-400 uppercase tracking-widest leading-none mb-1">
                                            {group}
                                        </div>
                                        {groupOptions.map(opt => (
                                            <button
                                                key={opt.value}
                                                onClick={() => handleSelect(opt.value)}
                                                className={clsx(
                                                    "w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-left transition-colors",
                                                    value === opt.value 
                                                        ? "bg-indigo-50 text-indigo-600 font-bold" 
                                                        : "text-stone-600 hover:bg-stone-50"
                                                )}
                                            >
                                                <Music size={14} className={clsx(value === opt.value ? "text-indigo-500" : "text-stone-300")} />
                                                <span className="truncate">{opt.label}</span>
                                            </button>
                                        ))}
                                    </div>
                                ))}
                                
                                {onUpload && (
                                    <div className="px-1 mt-1 pt-1 border-t border-stone-100">
                                        <button
                                            onClick={() => handleSelect('UPLOAD_NEW')}
                                            className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-indigo-600 font-bold hover:bg-indigo-50 transition-colors"
                                        >
                                            <Plus size={14} />
                                            <span>Upload New...</span>
                                        </button>
                                    </div>
                                )}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};
