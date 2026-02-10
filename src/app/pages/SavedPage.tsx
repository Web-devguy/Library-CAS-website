import { Bookmark as BookmarkIcon, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { Header } from '../components/Header';
import { MobileBottomNav } from '../components/MobileBottomNav';
import { mockNewsItems } from '../data/mockData';
import { format } from 'date-fns';

export function SavedPage() {
  const [savedItems, setSavedItems] = useState(mockNewsItems.slice(0, 3));
  const [searchQuery, setSearchQuery] = useState('');

  const handleRemove = (id: string) => {
    setSavedItems(savedItems.filter((item) => item.id !== id));
  };

  return (
    <div className="min-h-screen bg-[#F5F7F9]">
      <Header onSearch={setSearchQuery} searchQuery={searchQuery} />

      <main className="max-w-[1200px] mx-auto p-4 sm:p-6 lg:p-8">
        <div className="flex items-center gap-3 mb-6">
          <BookmarkIcon className="w-6 h-6 text-[#006D77]" />
          <h1 className="text-2xl text-[#2D2E2E]">Saved Alerts</h1>
        </div>

        {savedItems.length === 0 ? (
          <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
            <BookmarkIcon className="w-12 h-12 text-[#6B6C6E] mx-auto mb-4" />
            <h2 className="text-xl text-[#2D2E2E] mb-2">No saved items yet</h2>
            <p className="text-[#6B6C6E]">
              Start saving publications to access them quickly later
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {savedItems.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="text-lg text-[#2D2E2E] mb-2">{item.title}</h3>
                    <p className="text-sm text-[#6B6C6E] mb-3">{item.description}</p>
                    
                    <div className="flex flex-wrap gap-2 mb-3">
                      <span className="px-2 py-1 bg-[#F5F7F9] text-[#006D77] text-xs rounded">
                        {item.subject}
                      </span>
                      <span className="px-2 py-1 bg-[#F5F7F9] text-[#6B6C6E] text-xs rounded">
                        {item.sourceType}
                      </span>
                    </div>

                    <div className="flex items-center gap-4 text-xs text-[#6B6C6E]">
                      {item.author && <span>{item.author}</span>}
                      <span>{format(new Date(item.publishDate), 'MMM dd, yyyy')}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => handleRemove(item.id)}
                    className="p-2 text-[#6B6C6E] hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      <MobileBottomNav />
      <div className="h-20 lg:hidden" />
    </div>
  );
}
