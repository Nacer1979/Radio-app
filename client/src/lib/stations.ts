export const categories = ["Music", "News", "Talk", "Sports", "Entertainment"];
export const languages = ["Arabic", "English", "French"];
export const countries = [
  "Globe Saudi Arabia",
  "Globe UK",
  "Globe Egypt",
  "Globe Syria",
  "Globe USA",
  "Globe France",
  "Globe Canada",
];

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
  {
    id: "rotana-classic",
    name: "Rotana Classic",
    description: "أغاني كلاسيكية عربية",
    category: "Music",
    language: "Arabic",
    country: "Globe Saudi Arabia",
    streamUrl: "https://stream.rotana.net/classic",
    logo: "https://via.placeholder.com/200/8B4513/FFFFFF?text=Rotana+Classic",
  },
  {
    id: "bbc-arabic",
    name: "BBC Arabic",
    description: "أخبار عالمية باللغة العربية",
    category: "News",
    language: "Arabic",
    country: "Globe UK",
    streamUrl: "https://stream.bbc.co.uk/arabic",
    logo: "https://via.placeholder.com/200/000000/FFFFFF?text=BBC+Arabic",
  },
  {
    id: "nile-fm",
    name: "Nile FM",
    description: "موسيقى معاصرة",
    category: "Music",
    language: "Arabic",
    country: "Globe Egypt",
    streamUrl: "https://stream.nilefm.com",
    logo: "https://via.placeholder.com/200/0066CC/FFFFFF?text=Nile+FM",
  },
  {
    id: "mbc-fm",
    name: "MBC FM",
    description: "موسيقى وترفيه عربي",
    category: "Music",
    language: "Arabic",
    country: "Globe Saudi Arabia",
    streamUrl: "https://stream.mbcfm.com",
    logo: "https://via.placeholder.com/200/FF0000/FFFFFF?text=MBC+FM",
  },
  {
    id: "radio-damascus",
    name: "Radio Damascus",
    description: "محطة إذاعة وطنية",
    category: "News",
    language: "Arabic",
    country: "Globe Syria",
    streamUrl: "https://stream.radiodamascus.com",
    logo: "https://via.placeholder.com/200/CE1126/FFFFFF?text=Radio+Damascus",
  },
  {
    id: "bbc-radio-1",
    name: "BBC Radio 1",
    description: "Popular music and entertainment",
    category: "Music",
    language: "English",
    country: "Globe UK",
    streamUrl: "https://stream.bbc.co.uk/radio1",
    logo: "https://via.placeholder.com/200/000000/FFCC00?text=BBC+Radio+1",
  },
  {
    id: "france-inter",
    name: "France Inter",
    description: "Informations et divertissement",
    category: "News",
    language: "French",
    country: "Globe France",
    streamUrl: "https://stream.franceinter.fr",
    logo: "https://via.placeholder.com/200/002395/FFFFFF?text=France+Inter",
  },
  {
    id: "rtl-france",
    name: "RTL France",
    description: "Actualités et musique",
    category: "News",
    language: "French",
    country: "Globe France",
    streamUrl: "https://stream.rtl.fr",
    logo: "https://via.placeholder.com/200/FF0000/FFFFFF?text=RTL+France",
  },
  {
    id: "rmc-france",
    name: "RMC France",
    description: "Informations et sports",
    category: "News",
    language: "French",
    country: "Globe France",
    streamUrl: "https://stream.rmc.fr",
    logo: "https://via.placeholder.com/200/9933CC/FFFFFF?text=RMC+France",
  },
  {
    id: "abc-lounge",
    name: "ABC Lounge",
    description: "Musique lounge et relaxante",
    category: "Music",
    language: "French",
    country: "Globe France",
    streamUrl: "https://stream.abclounge.fr",
    logo: "https://via.placeholder.com/200/0099FF/FFFFFF?text=ABC+Lounge",
  },
  {
    id: "classic-fm",
    name: "Classic FM",
    description: "Classical music station",
    category: "Music",
    language: "English",
    country: "Globe UK",
    streamUrl: "https://stream.classicfm.co.uk",
    logo: "https://via.placeholder.com/200/FFD700/000000?text=Classic+FM",
  },
  {
    id: "virgin-radio",
    name: "Virgin Radio",
    description: "Rock and pop music",
    category: "Music",
    language: "English",
    country: "Globe UK",
    streamUrl: "https://stream.virginradio.co.uk",
    logo: "https://via.placeholder.com/200/FF0000/FFFFFF?text=Virgin+Radio",
  },
  {
    id: "sky-fm",
    name: "Sky FM",
    description: "Diverse music selection",
    category: "Music",
    language: "English",
    country: "Globe USA",
    streamUrl: "https://stream.skyfm.com",
    logo: "https://via.placeholder.com/200/0066FF/FFFFFF?text=Sky+FM",
  },
  {
    id: "npr-news",
    name: "NPR News",
    description: "National Public Radio",
    category: "News",
    language: "English",
    country: "Globe USA",
    streamUrl: "https://stream.npr.org",
    logo: "https://via.placeholder.com/200/003366/FFFFFF?text=NPR+News",
  },
  {
    id: "cbc-radio",
    name: "CBC Radio",
    description: "Canadian Broadcasting Corporation",
    category: "News",
    language: "English",
    country: "Globe Canada",
    streamUrl: "https://stream.cbc.ca",
    logo: "https://via.placeholder.com/200/FF0000/FFFFFF?text=CBC+Radio",
  },
];

export function searchStations(query: string): RadioStation[] {
  const lowerQuery = query.toLowerCase();
  return radioStations.filter(
    (station) =>
      station.name.toLowerCase().includes(lowerQuery) ||
      (station.description && station.description.toLowerCase().includes(lowerQuery))
  );
}
