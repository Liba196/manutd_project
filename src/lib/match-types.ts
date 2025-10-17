// Match types (without API dependency)
export interface Match {
  id: number;
  date: string;
  status: 'scheduled' | 'live' | 'finished' | 'postponed' | 'cancelled';
  homeTeam: {
    id: number;
    name: string;
    logo: string;
  };
  awayTeam: {
    id: number;
    name: string;
    logo: string;
  };
  score: {
    home: number | null;
    away: number | null;
  };
  competition: string;
  venue: {
    name: string;
    city: string;
  };
  referee: string | null;
}
