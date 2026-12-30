'use client';

import { useState } from 'react';
import { A11yChecker } from './components/A11yChecker';
import { FilterSidebar } from './components/FilterSidebar';
import { VenueCard, Venue } from './components/VenueCard';
import { Sparkles } from 'lucide-react';

const mockVenues: Venue[] = [
  {
    id: '1',
    name: 'Echo Building Hall A & B',
    category: 'study',
    location: 'Building 29, Delft Campus',
    hours: '08:00 - 22:00',
    accessible: true,
    description: 'Energy-neutral teaching hall featuring flexible study spaces, power outlets at every desk, and quiet zones.'
  },
  {
    id: '2',
    name: 'TU Delft Central Library',
    category: 'study',
    location: 'Promenade 1, Delft',
    hours: '08:00 - 00:00',
    accessible: true,
    description: 'Iconic cone building with group project rooms, computer labs, and quiet study spaces.'
  },
  {
    id: '3',
    name: 'Coffee Star @ Library',
    category: 'dining',
    location: 'Library Ground Floor',
    hours: '08:30 - 18:00',
    accessible: true,
    description: 'Fresh espresso, sandwiches, and outdoor seating terrace.'
  },
  {
    id: '4',
    name: 'Fakbar EWI',
    category: 'dining',
    location: 'Mekelweg 4, EWI Highrise',
    hours: '16:00 - 21:00',
    accessible: false,
    description: 'Student-run social bar for faculty relaxation and evening meetups.'
  }
];

export default function Home() {
  const [category, setCategory] = useState<string>('all');
  const [accessibleOnly, setAccessibleOnly] = useState<boolean>(false);

  const filteredVenues = mockVenues.filter((v) => {
    const matchesCategory = category === 'all' || v.category === category;
    const matchesAccessibility = !accessibleOnly || v.accessible;
    return matchesCategory && matchesAccessibility;
  });

  return (
    <main className="max-w-7xl mx-auto p-6 space-y-6">
      <A11yChecker />

      <div className="flex flex-col md:flex-row gap-6">
        <FilterSidebar
          category={category}
          onSelectCategory={setCategory}
          accessibleOnly={accessibleOnly}
          onToggleAccessible={() => setAccessibleOnly(!accessibleOnly)}
        />

        <section className="flex-1 space-y-4">
          <div className="flex items-center justify-between bg-slate-900 p-4 rounded-xl border border-slate-800">
            <div>
              <h2 className="text-lg font-bold text-slate-100">Campus Facilities & Services</h2>
              <p className="text-xs text-slate-400">
                Showing {filteredVenues.length} of {mockVenues.length} locations
              </p>
            </div>
            <div className="flex items-center space-x-2 text-xs bg-sky-950 text-sky-300 px-3 py-1.5 rounded-lg border border-sky-800">
              <Sparkles className="w-3.5 h-3.5" />
              <span>v0.dev Scaffolded</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredVenues.map((venue) => (
              <VenueCard key={venue.id} venue={venue} />
            ))}
          </div>

          {filteredVenues.length === 0 && (
            <div className="text-center py-12 bg-slate-900 rounded-xl border border-slate-800 text-slate-400 text-sm">
              No facilities match the selected filters.
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
