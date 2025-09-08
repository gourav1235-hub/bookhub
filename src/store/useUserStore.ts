import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User, Book, ReadingList } from '../types';

interface UserState {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  addToFavorites: (book: Book) => void;
  removeFromFavorites: (bookId: string) => void;
  addToCurrentlyReading: (book: Book) => void;
  removeFromCurrentlyReading: (bookId: string) => void;
  addToReadingHistory: (book: Book) => void;
  addToDownloads: (book: Book) => void;
  createCustomList: (name: string) => void;
  addBookToCustomList: (listId: string, book: Book) => void;
  removeBookFromCustomList: (listId: string, bookId: string) => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      
      login: async (email: string, password: string) => {
        // Simple mock authentication
        if (email && password) {
          const existingUsers = JSON.parse(localStorage.getItem('users') || '[]');
          const user = existingUsers.find((u: any) => u.email === email && u.password === password);
          
          if (user) {
            set({ 
              user: {
                id: user.id,
                name: user.name,
                email: user.email,
                readingHistory: user.readingHistory || [],
                downloads: user.downloads || [],
                favorites: user.favorites || [],
                currentlyReading: user.currentlyReading || [],
                customLists: user.customLists || [],
              }, 
              isAuthenticated: true 
            });
            return true;
          }
        }
        return false;
      },
      
      signup: async (name: string, email: string, password: string) => {
        const existingUsers = JSON.parse(localStorage.getItem('users') || '[]');
        const userExists = existingUsers.some((u: any) => u.email === email);
        
        if (!userExists) {
          const newUser = {
            id: Date.now().toString(),
            name,
            email,
            password,
            readingHistory: [],
            downloads: [],
            favorites: [],
            currentlyReading: [],
            customLists: [],
          };
          
          existingUsers.push(newUser);
          localStorage.setItem('users', JSON.stringify(existingUsers));
          
          set({ 
            user: {
              id: newUser.id,
              name: newUser.name,
              email: newUser.email,
              readingHistory: [],
              downloads: [],
              favorites: [],
              currentlyReading: [],
              customLists: [],
            }, 
            isAuthenticated: true 
          });
          return true;
        }
        return false;
      },
      
      logout: () => set({ user: null, isAuthenticated: false }),
      
      addToFavorites: (book: Book) => {
        const { user } = get();
        if (user) {
          const updatedFavorites = [...user.favorites, book];
          set({ user: { ...user, favorites: updatedFavorites } });
        }
      },
      
      removeFromFavorites: (bookId: string) => {
        const { user } = get();
        if (user) {
          const updatedFavorites = user.favorites.filter(book => book.id !== bookId);
          set({ user: { ...user, favorites: updatedFavorites } });
        }
      },
      
      addToCurrentlyReading: (book: Book) => {
        const { user } = get();
        if (user) {
          const updatedCurrentlyReading = [...user.currentlyReading, book];
          set({ user: { ...user, currentlyReading: updatedCurrentlyReading } });
        }
      },
      
      removeFromCurrentlyReading: (bookId: string) => {
        const { user } = get();
        if (user) {
          const updatedCurrentlyReading = user.currentlyReading.filter(book => book.id !== bookId);
          set({ user: { ...user, currentlyReading: updatedCurrentlyReading } });
        }
      },
      
      addToReadingHistory: (book: Book) => {
        const { user } = get();
        if (user) {
          const updatedHistory = [book, ...user.readingHistory.filter(b => b.id !== book.id)];
          set({ user: { ...user, readingHistory: updatedHistory } });
        }
      },
      
      addToDownloads: (book: Book) => {
        const { user } = get();
        if (user) {
          const updatedDownloads = [...user.downloads, book];
          set({ user: { ...user, downloads: updatedDownloads } });
        }
      },
      
      createCustomList: (name: string) => {
        const { user } = get();
        if (user) {
          const newList: ReadingList = {
            id: Date.now().toString(),
            name,
            books: [],
            createdAt: new Date().toISOString(),
          };
          const updatedLists = [...user.customLists, newList];
          set({ user: { ...user, customLists: updatedLists } });
        }
      },
      
      addBookToCustomList: (listId: string, book: Book) => {
        const { user } = get();
        if (user) {
          const updatedLists = user.customLists.map(list => 
            list.id === listId 
              ? { ...list, books: [...list.books, book] }
              : list
          );
          set({ user: { ...user, customLists: updatedLists } });
        }
      },
      
      removeBookFromCustomList: (listId: string, bookId: string) => {
        const { user } = get();
        if (user) {
          const updatedLists = user.customLists.map(list => 
            list.id === listId 
              ? { ...list, books: list.books.filter(book => book.id !== bookId) }
              : list
          );
          set({ user: { ...user, customLists: updatedLists } });
        }
      },
    }),
    {
      name: 'user-storage',
    }
  )
);
