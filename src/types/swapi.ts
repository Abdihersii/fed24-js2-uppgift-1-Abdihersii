export interface SwapiListResponse<T> {
    data: T[];
    next_page_url: string | null;
    prev_page_url: string | null;
  }