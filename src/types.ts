export interface Anime {
  id: string;
  title: string;
  japaneseTitle?: string;
  synopsis: string;
  imageUrl: string;
  bannerUrl?: string; // For hero section if needed
  episodes: number;
  status: string;
  score: number;
  genres: string[];
  youtubeId?: string;
}
