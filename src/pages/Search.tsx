import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import SearchBar from '../components/Books/SearchBar';
import BookCard from '../components/Books/BookCard';
import LoadingSkeleton from '../components/UI/LoadingSkeleton';
import Footer from '../components/Layout/Footer';
import { Book, SearchFilters } from '../types';
import { searchBooks } from '../utils/api';

interface SearchProps {
  initialQuery?: string;
}

const Search: React.FC<SearchProps> = ({ initialQuery = '' }) => {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  useEffect(() => {
    if (initialQuery) {
      handleSearch({ query: initialQuery });
    }
  }, [initialQuery]);

  const handleSearch = async (filters: SearchFilters) => {
    setLoading(true);
    setHasSearched(true);
    
    try {
      const results = await searchBooks(filters);
      setBooks(results);
    } catch (error) {
      console.error('Search failed:', error);
      setBooks([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="p-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
              Search Books
            </h1>
            <SearchBar onSearch={handleSearch} isLoading={loading} />
          </motion.div>

          {loading && <LoadingSkeleton />}

          {!loading && hasSearched && books.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <div className="text-gray-500 dark:text-gray-400 text-lg">
                No books found. Try a different search term.
              </div>
            </motion.div>
          )}

          {!loading && books.length > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between">
                <p className="text-gray-600 dark:text-gray-400">
                  Found {books.length} books
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {books.map((book, index) => (
                  <motion.div
                    key={book.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <BookCard book={book} />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {!hasSearched && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <div className="text-gray-500 dark:text-gray-400 text-lg">
                Start typing to search for books, authors, or subjects.
              </div>
            </motion.div>
          )}
        </div>
      </div>
      
      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Search;
