// Gemensamma typer för filmer

export interface FilmSummary {
    id: number;
    title: string;
    director: string;
    release_date: string;
    image_url?: string;
  }
  
  export interface FilmDetails {
    title: string;
    episode_id: number;
    director: string;
    producer: string;
    release_date: string;
    opening_crawl: string;
    image_url: string;
  }