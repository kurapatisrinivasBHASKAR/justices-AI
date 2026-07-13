import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Bookmark as BookmarkIcon, Trash2, Clock, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

interface Bookmark {
  id: number;
  content: string;
  created_at: string;
}

const Bookmarks = () => {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchBookmarks();
  }, []);

  const fetchBookmarks = async () => {
    try {
      const res = await axios.get('http://localhost:8000/api/bookmarks');
      if (res.data.bookmarks) {
        setBookmarks(res.data.bookmarks);
      }
    } catch (e) {
      console.error("Failed to load bookmarks", e);
    } finally {
      setIsLoading(false);
    }
  };

  const deleteBookmark = async (id: number) => {
    try {
      await axios.delete(`http://localhost:8000/api/bookmarks/${id}`);
      setBookmarks(bookmarks.filter(b => b.id !== id));
    } catch (e) {
      console.error("Failed to delete bookmark", e);
    }
  };

  return (
    <div className="p-8 lg:p-12 max-w-5xl mx-auto w-full">
      <div className="flex items-center space-x-3 mb-8 text-white">
        <BookmarkIcon className="w-8 h-8 text-gold-500" />
        <h1 className="text-3xl font-bold">Bookmarks</h1>
      </div>
      <p className="text-gray-400 mb-12">Your saved legal explanations and important context.</p>

      {isLoading ? (
        <div className="text-center text-gray-500 py-12">Loading bookmarks...</div>
      ) : bookmarks.length === 0 ? (
        <div className="text-center bg-dark-800 border border-dark-600 rounded-2xl py-24 flex flex-col items-center">
           <BookmarkIcon className="w-12 h-12 text-dark-500 mb-4" />
           <h3 className="text-xl text-white font-semibold mb-2">No bookmarks yet</h3>
           <p className="text-gray-400">Save important explanations from your chat to read them here later.</p>
           <Link to="/chat" className="mt-6 px-6 py-2 bg-gold-500 text-dark-900 rounded-lg font-medium hover:bg-gold-400 transition-colors">
              Start Chatting
           </Link>
        </div>
      ) : (
        <div className="grid gap-6">
          {bookmarks.map((bookmark) => (
            <div key={bookmark.id} className="bg-dark-800 border border-dark-600 rounded-xl overflow-hidden group">
              <div className="px-6 py-4 border-b border-dark-600 flex justify-between items-center bg-dark-700/30">
                 <div className="flex items-center space-x-2 text-sm text-gray-400">
                    <Clock className="w-4 h-4" />
                    <span>Saved on {new Date(bookmark.created_at).toLocaleDateString()}</span>
                 </div>
                 <button 
                   onClick={() => deleteBookmark(bookmark.id)}
                   className="text-red-400 opacity-0 group-hover:opacity-100 transition-opacity hover:text-red-300 p-1"
                   title="Remove bookmark"
                 >
                   <Trash2 className="w-5 h-5" />
                 </button>
              </div>
              <div className="p-6">
                 <div className="prose prose-sm prose-invert max-w-none whitespace-pre-wrap leading-relaxed text-gray-300">
                   {bookmark.content}
                 </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Bookmarks;
