import { Search, Bookmark } from 'lucide-react';
import { useState } from 'react';
import { ThemeToggle } from './ThemeToggle';

interface HeaderProps {
  onSearch: (query: string) => void;
  searchQuery: string;
}

export function Header({ onSearch, searchQuery }: HeaderProps) {
  const [localQuery, setLocalQuery] = useState(searchQuery);
  const [isSaved, setIsSaved] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(localQuery);
  };

  const handleSaveSearch = () => {
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-4">
            <h1 className="text-xl sm:text-2xl text-[#2D2E2E] whitespace-nowrap">
              Library CAS
            </h1>
            <div className="text-xs text-[#6B6C6E] hidden sm:block">
              Current Awareness Service
            </div>
          </div>
          <ThemeToggle />
        </div>
        
        <form onSubmit={handleSearch} className="relative">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6B6C6E]" />
              <input
                type="text"
                value={localQuery}
                onChange={(e) => setLocalQuery(e.target.value)}
                placeholder="Search across journals, books, and research..."
                className="w-full pl-12 pr-4 py-3 bg-[#F5F7F9] border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#006D77] focus:border-transparent transition-all"
              />
            </div>
            <button
              type="button"
              onClick={handleSaveSearch}
              className={`px-4 py-3 rounded-lg border transition-all whitespace-nowrap flex items-center gap-2 ${
                isSaved
                  ? 'bg-[#006D77] text-white border-[#006D77]'
                  : 'bg-white text-[#2D2E2E] border-gray-200 hover:border-[#006D77]'
              }`}
            >
              <Bookmark className="w-4 h-4" fill={isSaved ? 'currentColor' : 'none'} />
              <span className="hidden sm:inline">{isSaved ? 'Saved!' : 'Save'}</span>
            </button>
          </div>
        </form>
      </div>
    </header>
  );
}