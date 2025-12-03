import React from 'react';
import type { TagCategory } from '../types';

interface TagBadgeProps {
    label: string;
    category: TagCategory;
    className?: string;
}

const CATEGORY_STYLES: Record<TagCategory, string> = {
    base: 'bg-red-100 text-red-800 border-red-200',
    side: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    logistics: 'bg-blue-100 text-blue-800 border-blue-200',
    restrictions: 'bg-purple-100 text-purple-800 border-purple-200',
    style: 'bg-green-100 text-green-800 border-green-200',
};

export const TagBadge: React.FC<TagBadgeProps> = ({ label, category, className = '' }) => {
    return (
        <span
            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${CATEGORY_STYLES[category]} ${className}`}
        >
            {label}
        </span>
    );
};
