import axios from 'axios';
import { Book, SearchFilters } from '../types';

const GOOGLE_BOOKS_API = 'https://www.googleapis.com/books/v1/volumes';

export const searchBooks = async (filters: SearchFilters): Promise<Book[]> => {
  try {
    let query = filters.query;
    
    if (filters.author) {
      query += `+inauthor:${filters.author}`;
    }
    
    if (filters.category) {
      query += `+subject:${filters.category}`;
    }
    
    const params = {
      q: query,
      maxResults: 20,
      orderBy: filters.orderBy || 'relevance',
      langRestrict: filters.language || undefined,
    };
    
    const response = await axios.get(GOOGLE_BOOKS_API, { params });
    
    if (response.data.items) {
      return response.data.items.map((item: any) => ({
        id: item.id,
        title: item.volumeInfo.title || 'Unknown Title',
        authors: item.volumeInfo.authors || ['Unknown Author'],
        description: item.volumeInfo.description || 'No description available',
        thumbnail: item.volumeInfo.imageLinks?.thumbnail?.replace('http:', 'https:') || 'https://img-wrapper.vercel.app/image?url=https://placehold.co/128x190.png',
        publishedDate: item.volumeInfo.publishedDate,
        pageCount: item.volumeInfo.pageCount,
        categories: item.volumeInfo.categories,
        previewLink: item.volumeInfo.previewLink,
        downloadLink: item.accessInfo?.pdf?.downloadLink || item.accessInfo?.epub?.downloadLink,
        rating: item.volumeInfo.averageRating,
        language: item.volumeInfo.language,
      }));
    }
    
    return [];
  } catch (error) {
    console.error('Error searching books:', error);
    return [];
  }
};

export const getBookById = async (id: string): Promise<Book | null> => {
  try {
    const response = await axios.get(`${GOOGLE_BOOKS_API}/${id}`);
    const item = response.data;
    
    return {
      id: item.id,
      title: item.volumeInfo.title || 'Unknown Title',
      authors: item.volumeInfo.authors || ['Unknown Author'],
      description: item.volumeInfo.description || 'No description available',
      thumbnail: item.volumeInfo.imageLinks?.thumbnail?.replace('http:', 'https:') || 'https://img-wrapper.vercel.app/image?url=https://placehold.co/128x190.png',
      publishedDate: item.volumeInfo.publishedDate,
      pageCount: item.volumeInfo.pageCount,
      categories: item.volumeInfo.categories,
      previewLink: item.volumeInfo.previewLink,
      downloadLink: item.accessInfo?.pdf?.downloadLink || item.accessInfo?.epub?.downloadLink,
      rating: item.volumeInfo.averageRating,
      language: item.volumeInfo.language,
    };
  } catch (error) {
    console.error('Error fetching book:', error);
    return null;
  }
};
