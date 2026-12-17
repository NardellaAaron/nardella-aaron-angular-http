export interface NasaApod {
    date: string;
    explanation: string;
    media_type: 'image' | 'video';
    title: string;
    url: string;
    copyright?: string;
  }
  