/**
 * DescriptionSection Component
 * 
 * A labelled text area for descriptions, notes, or long-form content.
 * Supports read-only and editable modes.
 */

import React from 'react';
import { clsx } from 'clsx';

import { Label } from '../inputs/Label';
import { Textarea } from '../inputs/Textarea';

export interface DescriptionSectionProps {
    /** Optional icon to display on the left */
    icon?: React.ReactNode;
    /** Optional label (defaults to "Description & Notes") */
    label?: string;
    /** Current value */
    value: string;
    /** Whether the section is in editing mode */
    isEditing?: boolean;
    /** Called when value changes */
    onChange?: (value: string) => void;
    /** Placeholder text for editing mode */
    placeholder?: string;
    className?: string;
}

export const DescriptionSection: React.FC<DescriptionSectionProps> = ({
    icon,
    label = 'Description & Notes',
    value,
    isEditing,
    onChange,
    placeholder = 'Add context, sub-tasks, or notes here...',
    className
}) => (
    <div className={clsx('flex gap-4 items-start group', className)}>
        {icon && (
            <div className="flex items-center justify-center w-9 h-9 bg-white rounded-xl shadow-sm border border-stone-100 text-stone-400 shrink-0">
                {icon}
            </div>
        )}
        <div className='flex-1 min-w-0'>
            <Label className="mb-2 px-1 leading-none">
                {label}
            </Label>
            {isEditing && onChange ? (
                <Textarea 
                    value={value} 
                    onChange={(e) => onChange(e.target.value)} 
                    placeholder={placeholder}
                    rows={5} 
                    className="p-4 rounded-[1.5rem] border-2 border-indigo-50 focus:border-indigo-200 focus:ring-4 focus:ring-indigo-500/5 shadow-sm max-w-none"
                />
            ) : (
                <div className="p-4 bg-white rounded-[1.5rem] border border-stone-100 shadow-sm min-h-[80px]">
                    {value ? (
                        <p className='text-stone-600 whitespace-pre-wrap leading-relaxed'>{value}</p>
                    ) : (
                        <p className="text-stone-300 italic font-medium">No description provided yet.</p>
                    )}
                </div>
            )}
        </div>
    </div>
);

