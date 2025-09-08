export interface Book {
  id: string;
  title: string;
  authors: string[];
  description?: string;
  thumbnail?: string;
  publishedDate?: string;
  pageCount?: number;
  categories?: string[];
  previewLink?: string;
  downloadLink?: string;
  rating?: number;
  language?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  readingHistory: Book[];
  downloads: Book[];
  favorites: Book[];
  currentlyReading: Book[];
  customLists: ReadingList[];
}

export interface ReadingList {
  id: string;
  name: string;
  books: Book[];
  createdAt: string;
}

export interface SearchFilters {
  query: string;
  author?: string;
  category?: string;
  language?: string;
  orderBy?: 'relevance' | 'newest' | 'oldest';
}
