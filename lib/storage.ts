export interface Track {
  id: string;
  title: string;
  genre: string;
  duration: string;
  audioUrl: string;
  coverUrl: string;
  lyrics?: string;
  createdAt: number;
}

const STORAGE_KEY = 'musique_tracks';
const TRACK_EXPIRY_DAYS = 7;

export function saveTrack(track: Track): void {
  if (typeof window === 'undefined') return;
  
  const tracks = getTracks();
  tracks.unshift(track);
  
  const limitedTracks = tracks.slice(0, 20);
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify(limitedTracks));
}

export function getTracks(): Track[] {
  if (typeof window === 'undefined') return [];
  
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    
    const tracks: Track[] = JSON.parse(stored);
    const now = Date.now();
    const expiryMs = TRACK_EXPIRY_DAYS * 24 * 60 * 60 * 1000;
    
    const validTracks = tracks.filter(track => {
      return (now - track.createdAt) < expiryMs;
    });
    
    if (validTracks.length !== tracks.length) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(validTracks));
    }
    
    return validTracks;
  } catch (error) {
    console.error('Failed to load tracks:', error);
    return [];
  }
}

export function deleteTrack(id: string): void {
  if (typeof window === 'undefined') return;
  
  const tracks = getTracks();
  const filtered = tracks.filter(t => t.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
}

export function clearAllTracks(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(STORAGE_KEY);
}
