import { RadioStation } from "@/lib/stations";
import { Button } from "@/components/ui/button";
import { Play, Heart } from "lucide-react";

interface StationCardProps {
  station: RadioStation;
  isPlaying: boolean;
  isFavorite: boolean;
  onPlay: () => void;
  onFavorite: () => void;
}

export default function StationCard({
  station,
  isPlaying,
  isFavorite,
  onPlay,
  onFavorite,
}: StationCardProps) {
  return (
    <div
      className={`relative group overflow-hidden rounded-xl border transition-all duration-300 cursor-pointer ${
        isPlaying
          ? "border-accent bg-card/80 shadow-lg shadow-accent/20"
          : "border-border bg-card hover:border-accent/50 hover:shadow-md hover:shadow-accent/10"
      }`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      <div className="relative p-4 md:p-5 h-full flex flex-col">
        <div className="mb-3 flex-1">
          <h3 className="font-display font-bold text-base md:text-lg text-foreground mb-1 line-clamp-2">
            {station.name}
          </h3>
          <p className="text-xs md:text-sm text-muted-foreground line-clamp-2">
            {station.description}
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mb-3">
          <span className="inline-block px-2 py-1 text-xs rounded-full bg-accent/10 text-accent border border-accent/30">
            {station.category}
          </span>
          <span className="inline-block px-2 py-1 text-xs rounded-full bg-muted/50 text-muted-foreground border border-border">
            {station.language}
          </span>
        </div>

        <div className="text-xs text-muted-foreground mb-3">
          Globe {station.country}
        </div>

        <div className="flex gap-2">
          <Button
            onClick={onPlay}
            size="sm"
            className={`flex-1 transition-all duration-200 ${
              isPlaying
                ? "bg-accent hover:bg-accent/90 text-accent-foreground"
                : "bg-accent/20 hover:bg-accent/30 text-accent border border-accent/50"
            }`}
          >
            <Play className="w-3 h-3 mr-1" />
            {isPlaying ? "Playing" : "Play"}
          </Button>
          <Button
            onClick={onFavorite}
            size="sm"
            variant="outline"
            className={`px-3 transition-all duration-200 ${
              isFavorite
                ? "border-accent/50 bg-accent/10 text-accent"
                : "border-border hover:border-accent/50"
            }`}
          >
            <Heart
              className="w-3 h-3"
              fill={isFavorite ? "currentColor" : "none"}
            />
          </Button>
        </div>
      </div>

      {isPlaying && (
        <div className="absolute top-0 right-0 w-1 h-1 bg-accent rounded-full animate-pulse" />
      )}
    </div>
  );
}
