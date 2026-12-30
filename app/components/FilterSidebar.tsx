'use client';
import React from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Search, Accessibility } from 'lucide-react';

interface FilterSidebarProps {
  category: string;
  onSelectCategory: (cat: string) => void;
  accessibleOnly: boolean;
  onToggleAccessible: () => void;
}

export const FilterSidebar: React.FC<FilterSidebarProps> = ({
  category,
  onSelectCategory,
  accessibleOnly,
  onToggleAccessible,
}) => {
  const categories = [
    { id: 'all', label: 'All Facilities' },
    { id: 'study', label: 'Study Spaces' },
    { id: 'dining', label: 'Food & Coffee' },
    { id: 'transport', label: 'Bike & Transit' },
  ];

  return (
    <aside className="w-full md:w-64 bg-slate-900 border border-slate-800 rounded-xl p-5 flex-shrink-0 space-y-6">
      <div>
        <label htmlFor="search-input" className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
          Search Campus Locations
        </label>
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-3.5 text-slate-500" />
          <input
            id="search-input"
            type="text"
            placeholder="e.g. Echo, Library..."
            className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-9 pr-3 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:border-sky-500 outline-none"
          />
        </div>
      </div>

      <div>
        <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">Categories</h2>
        <div className="space-y-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition flex items-center justify-between min-h-[44px] ${
                category === cat.id
                  ? 'bg-sky-600 text-white'
                  : 'bg-slate-950 text-slate-300 hover:bg-slate-800'
              }`}
            >
              <span>{cat.label}</span>
              {category === cat.id && <Badge variant="info">Active</Badge>}
            </button>
          ))}
        </div>
      </div>

      <div className="pt-4 border-t border-slate-800">
        <button
          onClick={onToggleAccessible}
          aria-pressed={accessibleOnly}
          className={`w-full p-3 rounded-lg border text-xs font-semibold flex items-center space-x-2 transition min-h-[48px] ${
            accessibleOnly
              ? 'bg-emerald-950 text-emerald-300 border-emerald-700'
              : 'bg-slate-950 text-slate-400 border-slate-800 hover:border-slate-700'
          }`}
        >
          <Accessibility className="w-4 h-4 text-emerald-400 flex-shrink-0" />
          <span>Wheelchair Accessible Only</span>
        </button>
      </div>
    </aside>
  );
};
