import { useEffect, useRef, useState } from "react";
import { RadioStation } from "@/lib/stations";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Play, Pause, Volume2, Heart } from "lucide-react";
import { Card } from "@/components/ui/card";

interface RadioPlayerProps {
  station: RadioStation | null;
  isPlaying: boolean;
  onPlayPause: () => void;
  onFavorite?: () => void;
  isFavorite?: boolean;
}

export default function RadioPlayer({
  station,
  isPlaying,
  onPlayPause,
  onFavorite,
  isFavorite = false,
}: RadioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [volume, setVolume] = useState(70);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (station && isPlaying) {
      setIsLoading(true);
      audio.src = station.streamUrl;
      audio.volume = volume / 100;
      audio.play().catch(() => {
        setIsLoading(false);
      });
    } else {
      audio.pause();
    }
  }, [station, isPlaying, volume]);

  const handleVolumeChange = (value: number[]) => {
    setVolume(value[0]);
    if (audioRef.current) {
      audioRef.current.volume = value[0] / 100;
    }
  };

  return (
    <Card className="sticky top-4 p-6 md:p-8 bg-card border-border">
      <audio
        ref={audioRef}
        onCanPlay={() => setIsLoading(false)}
        onError={() => setIsLoading(false)}
      />

      <div className="text-center mb-6">
        <h2 className="text-lg md:text-xl font-display font-bold text-foreground mb-4">
          Now Playing
        </h2>
        
        {station ? (
          <div>
            {station.logo && (
              <div className="mb-4 flex justify-center">
                <div className="w-24 h-24 md:w-32 md:h-32 rounded-lg overflow-hidden border-2 border-accent/30 bg-muted flex items-center justify-center">
                  <img
                    src={station.logo}
                    alt={station.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            )}
            <p className="text-lg md:text-xl font-bold text-accent mb-1">
              {station.name}
            </p>
            <p className="text-xs md:text-sm text-muted-foreground">
              {station.description}
            </p>
          </div>
        ) : (
          <p className="text-muted-foreground">Select a station to start</p>
        )}
      </div>

      <div className="space-y-4">
        <Button
          onClick={onPlayPause}
          disabled={!station || isLoading}
          size="lg"
          className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-display font-bold"
        >
          {isLoading ? (
            <>Loading...</>
          ) : isPlaying ? (
            <>
              <Pause className="w-5 h-5 mr-2" />
              Pause
            </>
          ) : (
            <>
              <Play className="w-5 h-5 mr-2" />
              Play
            </>
          )}
        </Button>

        {onFavorite && (
          <Button
            onClick={onFavorite}
            variant="outline"
            size="lg"
            className={`w-full transition-all duration-200 ${
              isFavorite
                ? "border-accent/50 bg-accent/10 text-accent hover:bg-accent/20"
                : "border-border hover:border-accent/50"
            }`}
          >
            <Heart
              className="w-5 h-5 mr-2"
              fill={isFavorite ? "currentColor" : "none"}
            />
            {isFavorite ? "Saved" : "Save"}
          </Button>
        )}

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs md:text-sm font-medium text-muted-foreground">
              Volume
            </label>
            <span className="text-xs md:text-sm font-medium text-muted-foreground">
              {volume}%
            </span>
          </div>
          <div className="flex items-center gap-3">
            <Volume2 className="w-4 h-4 text-muted-foreground flex-shrink-0" />
            <Slider
              value={[volume]}
              onValueChange={handleVolumeChange}
              min={0}
              max={100}
              step={1}
              className="flex-1"
            />
          </div>
        </div>
      </div>

      {station && (
        <div className="mt-6 pt-6 border-t border-border text-xs text-muted-foreground space-y-2">
          <div>
            <span className="font-medium">Category:</span> {station.category}
          </div>
          <div>
            <span className="font-medium">Language:</span> {station.language}
          </div>
          <div>
            <span className="font-medium">Country:</span> {station.country}
          </div>
        </div>
      )}
    </Card>
  );
}
