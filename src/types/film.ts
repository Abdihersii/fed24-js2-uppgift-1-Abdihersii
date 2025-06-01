// Gemensamma typer för filmer

import type { PersonListItem } from "./people";

export interface FilmSummary {
    id: number;
    title: string;
    director: string;
    release_date: string;
    image_url?: string;
  }
  
  export interface FilmListItem {
    id: number;
    title: string;
  }
  
  export interface FilmDetails {
    title: string;
    episode_id: number;
    director: string;
    producer: string;
    release_date: string;
    opening_crawl: string;
    image_url: string;
    characters: PersonListItem[];
  }

 