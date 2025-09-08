import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Heart } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
      className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About BookHub */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              BookHub
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
              Your digital library, anytime, anywhere. Discover millions of books, 
              create your personal library, and enjoy reading with our modern platform.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Features
            </h3>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <li>• Search & Discover Books</li>
              <li>• Personal Reading Lists</li>
              <li>• Download & Read Online</li>
              <li>• Reading Progress Tracking</li>
              <li>• Dark/Light Mode</li>
            </ul>
          </div>

          {/* Creator Section */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Created By
            </h3>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-primary-500 to-blue-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                GS
              </div>
              <div>
                <p className="text-gray-900 dark:text-white font-semibold">
                  Gourav Sarkar
                </p>
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  Versatile Code Artist
                </p>
              </div>
            </div>
            
            <div className="flex space-x-3">
              <a
                href="https://github.com/gourav1235-hub"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/gourav-sarkar-762723326/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-blue-600 transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="mailto:gouravsarkar399@gmail.com"
                className="text-gray-400 hover:text-red-600 transition-colors"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700">
          <div className="flex flex-col md:flex-row justify-between items-center">
            
            {/* Left: Made with Love */}
            <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400 mb-4 md:mb-0">
              <span>Made with</span>
              <Heart className="w-4 h-4 text-red-500 fill-current" />
              <span>by Gourav Sarkar</span>
            </div>

            {/* Right: Copyright */}
            <div className="text-sm text-gray-600 dark:text-gray-400">
              © 2025 BookHub.
            </div>

          </div>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
