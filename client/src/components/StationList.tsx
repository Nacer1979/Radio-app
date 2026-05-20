import { RadioStation } from "@/lib/stations";
import StationCard from "./StationCard";

interface StationListProps {
  stations: RadioStation[];
  playingStationId: string | null;
  favorites: string[];
  onPlay: (station: RadioStation) => void;
  onFavorite: (stationId: string) => void;
}

export default function StationList({
  stations,
  playingStationId,
  favorites,
  onPlay,
  onFavorite,
}: StationListProps) {
  if (stations.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <div className="text-4xl mb-4">Search icon</div>
        <h3 className="text-lg font-display font-bold text-foreground mb-2">
          No stations found
        </h3>
        <p className="text-muted-foreground">
          Try adjusting your search or filters
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {stations.map((station) => (
        <StationCard
          key={station.id}
          station={station}
          isPlaying={playingStationId === station.id}
          isFavorite={favorites.includes(station.id)}
          onPlay={() => onPlay(station)}
          onFavorite={() => onFavorite(station.id)}
        />
      ))}
    </div>
  );
}
