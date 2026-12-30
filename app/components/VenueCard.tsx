import React from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { MapPin, Clock } from 'lucide-react';

export interface Venue {
  id: string;
  name: string;
  category: string;
  location: string;
  hours: string;
  accessible: boolean;
  description: string;
}

export const VenueCard: React.FC<{ venue: Venue }> = ({ venue }) => {
  return (
    <Card className="flex flex-col justify-between">
      <div className="space-y-3">
        <div className="flex items-start justify-between">
          <h3 className="font-bold text-slate-100 text-base">{venue.name}</h3>
          <Badge variant={venue.accessible ? 'success' : 'info'}>
            {venue.accessible ? 'Accessible' : 'Standard'}
          </Badge>
        </div>
        <p className="text-xs text-slate-400 line-clamp-2">{venue.description}</p>
        <div className="space-y-1.5 text-xs text-slate-300 pt-2 border-t border-slate-800">
          <div className="flex items-center space-x-2">
            <MapPin className="w-3.5 h-3.5 text-sky-400" />
            <span>{venue.location}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Clock className="w-3.5 h-3.5 text-amber-400" />
            <span>{venue.hours}</span>
          </div>
        </div>
      </div>
      <div className="pt-4 mt-4 border-t border-slate-800/80">
        <Button variant="secondary" size="sm" className="w-full">
          View Interactive Details
        </Button>
      </div>
    </Card>
  );
};
