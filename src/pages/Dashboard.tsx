import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Trash2, BookOpen } from 'lucide-react';
import BookCard from '../components/Books/BookCard';
import Footer from '../components/Layout/Footer';
import { useUserStore } from '../store/useUserStore';

const Dashboard: React.FC = () => {
  const { 
    user, 
    createCustomList, 
    addBookToCustomList, 
    removeBookFromCustomList 
  } = useUserStore();
  
  const [newListName, setNewListName] = useState('');
  const [showCreateList, setShowCreateList] = useState(false);

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Please log in to access your dashboard
          </h2>
        </div>
      </div>
    );
  }

  const handleCreateList = () => {
    if (newListName.trim()) {
      createCustomList(newListName.trim());
      setNewListName('');
      setShowCreateList(false);
    }
  };

  const sections = [
    {
      title: 'Currently Reading',
      books: user.currentlyReading,
      emptyMessage: 'No books currently being read'
    },
    {
      title: 'Favorites',
      books: user.favorites,
      emptyMessage: 'No favorite books yet'
    },
    {
      title: 'Recent Downloads',
      books: user.downloads.slice(0, 8),
      emptyMessage: 'No downloads yet'
    },
    {
      title: 'Reading History',
      books: user.readingHistory.slice(0, 8),
      emptyMessage: 'No reading history yet'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="p-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Welcome back, {user.name}!
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Here's your reading dashboard
            </p>
          </motion.div>

          {/* Quick Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
          >
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
              <div className="text-2xl font-bold text-primary-600 dark:text-primary-400">
                {user.currentlyReading.length}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Currently Reading
              </div>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
              <div className="text-2xl font-bold text-red-600 dark:text-red-400">
                {user.favorites.length}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Favorites
              </div>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
              <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                {user.downloads.length}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Downloads
              </div>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
              <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                {user.readingHistory.length}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Books Read
              </div>
            </div>
          </motion.div>

          {/* Main Sections */}
          {sections.map((section, sectionIndex) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + sectionIndex * 0.1 }}
              className="mb-12"
            >
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                {section.title}
              </h2>
              
              {section.books.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                  {section.books.map((book, index) => (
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
              ) : (
                <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-xl shadow-lg">
                  <BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500 dark:text-gray-400">
                    {section.emptyMessage}
                  </p>
                </div>
              )}
            </motion.div>
          ))}

          {/* Custom Lists */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mb-12"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Custom Lists
              </h2>
              <button
                onClick={() => setShowCreateList(true)}
                className="flex items-center space-x-2 bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span>Create List</span>
              </button>
            </div>

            {showCreateList && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg mb-6"
              >
                <div className="flex space-x-4">
                  <input
                    type="text"
                    value={newListName}
                    onChange={(e) => setNewListName(e.target.value)}
                    placeholder="Enter list name"
                    className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    onKeyPress={(e) => e.key === 'Enter' && handleCreateList()}
                  />
                  <button
                    onClick={handleCreateList}
                    className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-2 rounded-lg transition-colors"
                  >
                    Create
                  </button>
                  <button
                    onClick={() => {
                      setShowCreateList(false);
                      setNewListName('');
                    }}
                    className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-2 rounded-lg transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </motion.div>
            )}

            {user.customLists.length > 0 ? (
              <div className="space-y-6">
                {user.customLists.map((list, listIndex) => (
                  <motion.div
                    key={list.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: listIndex * 0.1 }}
                    className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                        {list.name}
                      </h3>
                      <div className="text-sm text-gray-500 dark:text-gray-400">
                        {list.books.length} books
                      </div>
                    </div>
                    
                    {list.books.length > 0 ? (
                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {list.books.map((book) => (
                          <BookCard key={book.id} book={book} />
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-8">
                        <p className="text-gray-500 dark:text-gray-400">
                          No books in this list yet
                        </p>
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-xl shadow-lg">
                <Plus className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500 dark:text-gray-400">
                  Create your first custom reading list
                </p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
      
      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Dashboard;
