import { useState, useEffect } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Heart, Radio, Clock } from "lucide-react";
import RadioPlayer from "@/components/RadioPlayer";
import StationList from "@/components/StationList";
import SearchAndFilter from "@/components/SearchAndFilter";
import SleepTimer from "@/components/SleepTimer";
import LanguageSelector from "@/components/LanguageSelector";
import { useLanguage } from "@/contexts/LanguageContext";
import { getTranslation } from "@/lib/translations";
import {
  radioStations,
  RadioStation,
  searchStations,
} from "@/lib/stations";

export default function Home() {
  const { language, isRTL } = useLanguage();
  const t = (key: string) => getTranslation(language, key as any);
  
  const [currentStation, setCurrentStation] = useState<RadioStation | null>(
    null
  );
  const [isPlaying, setIsPlaying] = useState(false);
  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem("radioFavorites");
    return saved ? JSON.parse(saved) : [];
  });
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedLanguage, setSelectedLanguage] = useState("all");
  const [selectedCountry, setSelectedCountry] = useState("all");
  const [activeTab, setActiveTab] = useState("browse");
  const [sleepTimerOpen, setSleepTimerOpen] = useState(false);
  const [sleepTimerMinutes, setSleepTimerMinutes] = useState<number | null>(null);
  const [sleepTimerInterval, setSleepTimerInterval] = useState<NodeJS.Timeout | null>(null);

  useEffect(() => {
    localStorage.setItem("radioFavorites", JSON.stringify(favorites));
  }, [favorites]);

  const getFilteredStations = () => {
    let filtered = radioStations;

    if (searchQuery) {
      filtered = searchStations(searchQuery);
    }

    if (selectedCategory && selectedCategory !== "all") {
      filtered = filtered.filter((s) => s.category === selectedCategory);
    }

    if (selectedLanguage && selectedLanguage !== "all") {
      filtered = filtered.filter((s) => s.language === selectedLanguage);
    }

    if (selectedCountry && selectedCountry !== "all") {
      filtered = filtered.filter((s) => s.country === selectedCountry);
    }

    return filtered;
  };

  const filteredStations = getFilteredStations();
  const favoriteStations = radioStations.filter((s) =>
    favorites.includes(s.id)
  );

  const handlePlayPause = () => {
    if (!currentStation) return;
    setIsPlaying(!isPlaying);
  };

  const handlePlayStation = (station: RadioStation) => {
    if (currentStation?.id === station.id) {
      setIsPlaying(!isPlaying);
    } else {
      setCurrentStation(station);
      setIsPlaying(true);
    }
  };

  const handleToggleFavorite = (stationId: string) => {
    setFavorites((prev) =>
      prev.includes(stationId)
        ? prev.filter((id) => id !== stationId)
        : [...prev, stationId]
    );
  };

  const handleReset = () => {
    setSearchQuery("");
    setSelectedCategory("all");
    setSelectedLanguage("all");
    setSelectedCountry("all");
  };

  const handleSetSleepTimer = (minutes: number) => {
    if (sleepTimerInterval) {
      clearInterval(sleepTimerInterval);
    }
    setSleepTimerMinutes(minutes);
    const interval = setInterval(() => {
      setSleepTimerMinutes((prev) => {
        if (prev === null || prev <= 1) {
          setIsPlaying(false);
          clearInterval(interval);
          return null;
        }
        return prev - 1;
      });
    }, 60000);
    setSleepTimerInterval(interval);
  };

  const handleCancelSleepTimer = () => {
    if (sleepTimerInterval) {
      clearInterval(sleepTimerInterval);
    }
    setSleepTimerMinutes(null);
  };

  useEffect(() => {
    return () => {
      if (sleepTimerInterval) {
        clearInterval(sleepTimerInterval);
      }
    };
  }, [sleepTimerInterval]);

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-background border-b border-border">
        <div className="container py-3 flex items-center justify-between">
          <div></div>
          <LanguageSelector />
        </div>
      </div>

      <div
        className="relative w-full h-64 md:h-80 bg-cover bg-center overflow-hidden"
        style={{
          backgroundImage:
            "url(https://d2xsxph8kpxj0f.cloudfront.net/310419663028883625/iVSY2eWSqed77yyuLbhmDg/radio-hero-background-3w3GRCZZ7V4nUJpaMT3rze.webp)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/50 to-background" />

        <div className="relative h-full flex flex-col items-center justify-center text-center px-4">
          <div className="flex flex-col items-center justify-center gap-4 mb-4">
            <svg
              viewBox="0 0 200 200"
              className="w-24 h-24 md:w-32 md:h-32 text-accent"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="100" cy="100" r="90" className="text-cyan-400" stroke="currentColor" strokeWidth="3"/>
              <circle cx="100" cy="100" r="50" fill="white" opacity="0.1"/>
              <path d="M 100 60 Q 105 60 105 70 Q 105 80 100 85 Q 95 80 95 70 Q 95 60 100 60" fill="white" opacity="0.8"/>
              <rect x="80" y="75" width="3" height="15" fill="white" opacity="0.8"/>
              <rect x="85" y="70" width="3" height="20" fill="white" opacity="0.8"/>
              <rect x="90" y="68" width="3" height="22" fill="white" opacity="0.8"/>
              <rect x="107" y="75" width="3" height="15" fill="white" opacity="0.8"/>
              <rect x="112" y="70" width="3" height="20" fill="white" opacity="0.8"/>
              <rect x="117" y="68" width="3" height="22" fill="white" opacity="0.8"/>
            </svg>
            <h1 className="text-3xl md:text-5xl font-display font-bold text-white">
              Radio World
            </h1>
          </div>
          <p className="text-base md:text-lg text-gray-200 max-w-2xl">
            LIVE • MUSIC • NEWS
          </p>
        </div>
      </div>

      <div className="container py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <RadioPlayer
              station={currentStation}
              isPlaying={isPlaying}
              onPlayPause={handlePlayPause}
              onFavorite={
                currentStation
                  ? () => handleToggleFavorite(currentStation.id)
                  : undefined
              }
              isFavorite={
                currentStation ? favorites.includes(currentStation.id) : false
              }
            />
            <Button
              onClick={() => setSleepTimerOpen(true)}
              variant="outline"
              size="sm"
              className="w-full mt-4 border-border hover:border-accent/50"
            >
              <Clock className="w-4 h-4 mr-2" />
              {sleepTimerMinutes ? `Timer: ${sleepTimerMinutes}m` : "Sleep Timer"}
            </Button>
          </div>

          <div className="lg:col-span-2">
            <Tabs
              value={activeTab}
              onValueChange={setActiveTab}
              className="w-full"
            >
              <TabsList className="grid w-full grid-cols-2 bg-card border border-border">
                <TabsTrigger
                  value="browse"
                  className="data-[state=active]:bg-accent data-[state=active]:text-accent-foreground"
                >
                  <Radio className="w-4 h-4 mr-2" />
                  Browse
                </TabsTrigger>
                <TabsTrigger
                  value="favorites"
                  className="data-[state=active]:bg-accent data-[state=active]:text-accent-foreground"
                >
                  <Heart className="w-4 h-4 mr-2" />
                  Favorites ({favorites.length})
                </TabsTrigger>
              </TabsList>

              <TabsContent value="browse" className="space-y-6 mt-6">
                <SearchAndFilter
                  searchQuery={searchQuery}
                  onSearchChange={setSearchQuery}
                  selectedCategory={selectedCategory}
                  onCategoryChange={setSelectedCategory}
                  selectedLanguage={selectedLanguage}
                  onLanguageChange={setSelectedLanguage}
                  selectedCountry={selectedCountry}
                  onCountryChange={setSelectedCountry}
                  onReset={handleReset}
                />

                <div>
                  <h2 className="text-lg md:text-xl font-display font-bold text-foreground mb-4">
                    {searchQuery || (selectedCategory !== "all") || (selectedLanguage !== "all") || (selectedCountry !== "all")
                      ? `Found ${filteredStations.length} station${filteredStations.length !== 1 ? "s" : ""}`
                      : `All Stations (${filteredStations.length})`}
                  </h2>
                  <StationList
                    stations={filteredStations}
                    playingStationId={currentStation?.id || null}
                    favorites={favorites}
                    onPlay={handlePlayStation}
                    onFavorite={handleToggleFavorite}
                  />
                </div>
              </TabsContent>

              <TabsContent value="favorites" className="space-y-6 mt-6">
                <div>
                  <h2 className="text-lg md:text-xl font-display font-bold text-foreground mb-4">
                    Your Favorite Stations ({favoriteStations.length})
                  </h2>
                  {favoriteStations.length > 0 ? (
                    <StationList
                      stations={favoriteStations}
                      playingStationId={currentStation?.id || null}
                      favorites={favorites}
                      onPlay={handlePlayStation}
                      onFavorite={handleToggleFavorite}
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center py-12 text-center">
                      <Heart className="w-12 h-12 text-muted-foreground/50 mb-4" />
                      <h3 className="text-lg font-display font-bold text-foreground mb-2">
                        No favorites yet
                      </h3>
                      <p className="text-muted-foreground mb-4">
                        Add your favorite stations to listen to them later
                      </p>
                      <Button
                        onClick={() => setActiveTab("browse")}
                        className="bg-accent hover:bg-accent/90 text-accent-foreground"
                      >
                        Browse Stations
                      </Button>
                    </div>
                  )}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>

      <footer className="border-t border-border bg-card/50 py-6 md:py-8 mt-12">
        <div className="container text-center text-sm text-muted-foreground">
          <p>Radio World - Listen to radio from anywhere in the world</p>
          <p className="mt-2 text-xs">2026 Radio World. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
