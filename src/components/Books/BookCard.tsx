import React from 'react';
import { motion } from 'framer-motion';
import { Book as BookIcon, Download, Heart, Plus, Star } from 'lucide-react';
import { Book } from '../../types';
import { useUserStore } from '../../store/useUserStore';

interface BookCardProps {
  book: Book;
  onRead?: (book: Book) => void;
  onDownload?: (book: Book) => void;
  showActions?: boolean;
}

const BookCard: React.FC<BookCardProps> = ({ 
  book, 
  onRead, 
  onDownload, 
  showActions = true 
}) => {
  const { 
    isAuthenticated, 
    user, 
    addToFavorites, 
    removeFromFavorites,
    addToCurrentlyReading,
    addToReadingHistory,
    addToDownloads
  } = useUserStore();

  const isFavorite = user?.favorites.some(fav => fav.id === book.id) || false;
  const isReading = user?.currentlyReading.some(reading => reading.id === book.id) || false;

  const handleRead = () => {
    if (isAuthenticated) {
      addToReadingHistory(book);
      if (!isReading) {
        addToCurrentlyReading(book);
      }
    }
    
    if (book.previewLink) {
      window.open(book.previewLink, '_blank');
    }
    
    onRead?.(book);
  };

  const handleDownload = () => {
    if (isAuthenticated) {
      addToDownloads(book);
    }
    
    if (book.downloadLink) {
      window.open(book.downloadLink, '_blank');
    } else {
      // Fallback to preview link
      if (book.previewLink) {
        window.open(book.previewLink, '_blank');
      }
    }
    
    onDownload?.(book);
  };

  const handleFavoriteToggle = () => {
    if (!isAuthenticated) return;
    
    if (isFavorite) {
      removeFromFavorites(book.id);
    } else {
      addToFavorites(book);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5, scale: 1.02 }}
      transition={{ duration: 0.3 }}
      className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group"
    >
      <div className="relative">
        <img
          src={book.thumbnail}
          alt={book.title}
          className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://img-wrapper.vercel.app/image?url=https://placehold.co/300x400/e2e8f0/64748b?text=No+Cover';
          }}
        />
        
        {isAuthenticated && (
          <button
            onClick={handleFavoriteToggle}
            className={`absolute top-3 right-3 p-2 rounded-full transition-all duration-200 ${
              isFavorite
                ? 'bg-red-500 text-white'
                : 'bg-white dark:bg-gray-700 text-gray-600 dark:text-gray-300'
            } hover:scale-110 shadow-lg`}
          >
            <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
          </button>
        )}

        {book.rating && (
          <div className="absolute top-3 left-3 flex items-center space-x-1 bg-yellow-500 text-white px-2 py-1 rounded-full text-xs">
            <Star className="w-3 h-3 fill-current" />
            <span>{book.rating.toFixed(1)}</span>
          </div>
        )}
      </div>

      <div className="p-4">
        <h3 className="font-semibold text-lg text-gray-800 dark:text-white mb-2 line-clamp-2">
          {book.title}
        </h3>
        
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
          {book.authors.join(', ')}
        </p>

        {book.description && (
          <p className="text-xs text-gray-500 dark:text-gray-500 mb-4 line-clamp-3">
            {book.description}
          </p>
        )}

        <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-500 mb-4">
          {book.publishedDate && (
            <span>{new Date(book.publishedDate).getFullYear()}</span>
          )}
          {book.pageCount && (
            <span>{book.pageCount} pages</span>
          )}
        </div>

        {showActions && (
          <div className="flex space-x-2">
            <button
              onClick={handleRead}
              className="flex-1 flex items-center justify-center space-x-2 bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg transition-colors text-sm font-medium"
            >
              <BookIcon className="w-4 h-4" />
              <span>Read</span>
            </button>
            
            <button
              onClick={handleDownload}
              className="flex-1 flex items-center justify-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors text-sm font-medium"
            >
              <Download className="w-4 h-4" />
              <span>Download</span>
            </button>
          </div>
        )}

        {isAuthenticated && isReading && (
          <div className="mt-2 flex items-center space-x-1 text-xs text-blue-600 dark:text-blue-400">
            <Plus className="w-3 h-3" />
            <span>Currently Reading</span>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default BookCard;
