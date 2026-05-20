export interface RadioStation {
  id: string;
  name: string;
  category: string;
  language: string;
  country: string;
  streamUrl: string;
  logo?: string;
  description?: string;
}

export const radioStations: RadioStation[] = [
  // Arabic Stations
  {
    id: "rotana-classic",
    name: "Rotana Classic",
    logo: "https://via.placeholder.com/200?text=Rotana+Classic",
    category: "Music",
    language: "Arabic",
    country: "Saudi Arabia",
    streamUrl: "https://stream.rotana.net/classic",
    description: "أغاني كلاسيكية عربية",
  },
  {
    id: "bbc-arabic",
    name: "BBC Arabic",
    category: "News",
    language: "Arabic",
    country: "UK",
    streamUrl: "http://as-hls-ww-live.akamaized.net/pool_87948813/live/ww/bbc_world_service/bbc_world_service.isml/bbc_world_service-audio=96000.norewind.m3u8",
    description: "أخبار عالمية باللغة العربية",
  },
  {
    id: "nile-fm",
    name: "Nile FM",
    category: "Music",
    language: "Arabic",
    country: "Egypt",
    streamUrl: "https://stream.nilefm.net/live",
    description: "موسيقى عربية معاصرة",
  },
  {
    id: "mbc-fm",
    name: "MBC FM",
    category: "Music",
    language: "Arabic",
    country: "UAE",
    streamUrl: "https://stream.mbc.net/fm",
    description: "موسيقى عالمية وعربية",
  },
  {
    id: "radio-damascus",
    name: "Radio Damascus",
    category: "News",
    language: "Arabic",
    country: "Syria",
    streamUrl: "https://stream.radiodamascus.net",
    description: "محطة إذاعية وطنية",
  },

  // International Stations
  {
    id: "bbc-radio-1",
    name: "BBC Radio 1",
    category: "Music",
    language: "English",
    country: "UK",
    streamUrl: "http://as-hls-ww-live.akamaized.net/pool_01505109/live/ww/bbc_radio_one/bbc_radio_one.isml/bbc_radio_one-audio=96000.norewind.m3u8",
    description: "Popular music and entertainment",
  },
  {
    id: "bbc-radio-2",
    name: "BBC Radio 2",
    category: "Music",
    language: "English",
    country: "UK",
    streamUrl: "http://as-hls-ww-live.akamaized.net/pool_74208725/live/ww/bbc_radio_two/bbc_radio_two.isml/bbc_radio_two-audio=96000.norewind.m3u8",
    description: "Adult contemporary music",
  },
  {
    id: "bbc-radio-3",
    name: "BBC Radio 3",
    category: "Classical",
    language: "English",
    country: "UK",
    streamUrl: "http://as-hls-ww-live.akamaized.net/pool_23461179/live/ww/bbc_radio_three/bbc_radio_three.isml/bbc_radio_three-audio=96000.norewind.m3u8",
    description: "Classical and arts",
  },
  {
    id: "bbc-radio-4",
    name: "BBC Radio 4",
    category: "News",
    language: "English",
    country: "UK",
    streamUrl: "http://as-hls-ww-live.akamaized.net/pool_55057080/live/ww/bbc_radio_fourfm/bbc_radio_fourfm.isml/bbc_radio_fourfm-audio=96000.norewind.m3u8",
    description: "News, drama and entertainment",
  },
  {
    id: "bbc-radio-5",
    name: "BBC Radio 5 Live",
    category: "News",
    language: "English",
    country: "UK",
    streamUrl: "http://as-hls-ww-live.akamaized.net/pool_89021708/live/ww/bbc_radio_five_live/bbc_radio_five_live.isml/bbc_radio_five_live-audio=96000.norewind.m3u8",
    description: "News and sports",
  },
  {
    id: "bbc-radio-6",
    name: "BBC Radio 6 Music",
    category: "Music",
    language: "English",
    country: "UK",
    streamUrl: "http://as-hls-ww-live.akamaized.net/pool_81827798/live/ww/bbc_6music/bbc_6music.isml/bbc_6music-audio=96000.norewind.m3u8",
    description: "Alternative and indie music",
  },
  {
    id: "france-inter",
    name: "France Inter",
    category: "News",
    language: "French",
    country: "France",
    streamUrl: "https://stream.franceinter.net/live",
    description: "News and current affairs",
  },
  {
    id: "france-musique",
    name: "France Musique",
    category: "Classical",
    language: "French",
    country: "France",
    streamUrl: "https://stream.francemusique.net/live",
    description: "Classical music",
  },
  {
    id: "deutsche-welle",
    name: "Deutsche Welle",
    category: "News",
    language: "German",
    country: "Germany",
    streamUrl: "https://stream.dw.net/live",
    description: "International news",
  },
  {
    id: "rtl2",
    name: "RTL 2",
    category: "Music",
    language: "German",
    country: "Germany",
    streamUrl: "https://stream.rtl2.net/live",
    description: "Contemporary hits",
  },
];

export function getStationsByCategory(category: string): RadioStation[] {
  return radioStations.filter((station) => station.category === category);
}

export function getStationsByLanguage(language: string): RadioStation[] {
  return radioStations.filter((station) => station.language === language);
}

export function searchStations(query: string): RadioStation[] {
  const lowerQuery = query.toLowerCase();
  return radioStations.filter(
    (station) =>
      station.name.toLowerCase().includes(lowerQuery) ||
      station.description?.toLowerCase().includes(lowerQuery) ||
      station.country.toLowerCase().includes(lowerQuery)
  );
}

export const categories = Array.from(
  new Set(radioStations.map((s) => s.category))
);

export const languages = Array.from(
  new Set(radioStations.map((s) => s.language))
);

export const countries = Array.from(
  new Set(radioStations.map((s) => s.country))
);
