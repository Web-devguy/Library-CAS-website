import { useState, useMemo } from 'react';
import { Filter } from 'lucide-react';
import Masonry from 'react-responsive-masonry';
import { Header } from '../components/Header';
import { FilterSidebar } from '../components/FilterSidebar';
import { NewsCard } from '../components/NewsCard';
import { DetailPanel } from '../components/DetailPanel';
import { DiscoverySection } from '../components/DiscoverySection';
import { MobileBottomNav } from '../components/MobileBottomNav';
import { mockNewsItems, NewsItem } from '../data/mockData';

export function HomePage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItem, setSelectedItem] = useState<NewsItem | null>(null);
  const [filters, setFilters] = useState({
    subject: 'All Subjects',
    sourceType: 'All Types',
    urgency: 'All Urgency',
  });

  const filteredItems = useMemo(() => {
    return mockNewsItems.filter((item) => {
      const matchesSearch =
        searchQuery === '' ||
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.author?.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesSubject =
        filters.subject === 'All Subjects' || item.subject === filters.subject;

      const matchesSourceType =
        filters.sourceType === 'All Types' || item.sourceType === filters.sourceType;

      const matchesUrgency =
        filters.urgency === 'All Urgency' || item.urgency === filters.urgency;

      return matchesSearch && matchesSubject && matchesSourceType && matchesUrgency;
    });
  }, [searchQuery, filters]);

  return (
    <div className="min-h-screen bg-[#F5F7F9]">
      <Header onSearch={setSearchQuery} searchQuery={searchQuery} />

      <div className="flex">
        <FilterSidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          filters={filters}
          onFilterChange={setFilters}
        />

        <main className="flex-1 min-w-0">
          <div className="max-w-[1600px] mx-auto p-4 sm:p-6 lg:p-8">
            {/* Mobile Filter Button */}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden mb-6 flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-[#2D2E2E] hover:border-[#006D77] transition-colors"
            >
              <Filter className="w-5 h-5" />
              <span>Filters</span>
              {(filters.subject !== 'All Subjects' ||
                filters.sourceType !== 'All Types' ||
                filters.urgency !== 'All Urgency') && (
                <span className="w-2 h-2 bg-[#006D77] rounded-full" />
              )}
            </button>

            {/* Discovery Section */}
            <DiscoverySection />

            {/* Latest Updates */}
            <div className="mb-4">
              <h2 className="text-xl text-[#2D2E2E] mb-2">Latest Updates</h2>
              <p className="text-sm text-[#6B6C6E]">
                {filteredItems.length} publication{filteredItems.length !== 1 ? 's' : ''} found
              </p>
            </div>

            {/* News Feed */}
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_480px] gap-6">
              <div>
                {/* Mobile & Tablet: Single/2-column, Desktop: 3-column Masonry */}
                <div className="hidden lg:block">
                  <Masonry columnsCount={selectedItem ? 2 : 3} gutter="24px">
                    {filteredItems.map((item) => (
                      <NewsCard
                        key={item.id}
                        item={item}
                        onClick={() => setSelectedItem(item)}
                        isSelected={selectedItem?.id === item.id}
                      />
                    ))}
                  </Masonry>
                </div>

                {/* Tablet: 2-column grid */}
                <div className="hidden md:block lg:hidden">
                  <div className="grid grid-cols-2 gap-6">
                    {filteredItems.map((item) => (
                      <NewsCard
                        key={item.id}
                        item={item}
                        onClick={() => setSelectedItem(item)}
                        isSelected={selectedItem?.id === item.id}
                      />
                    ))}
                  </div>
                </div>

                {/* Mobile: Single column */}
                <div className="block md:hidden space-y-4">
                  {filteredItems.map((item) => (
                    <NewsCard
                      key={item.id}
                      item={item}
                      onClick={() => setSelectedItem(item)}
                      isSelected={selectedItem?.id === item.id}
                    />
                  ))}
                </div>
              </div>

              {/* Desktop Detail Panel */}
              {selectedItem && (
                <div className="hidden lg:block">
                  <DetailPanel
                    item={selectedItem}
                    onClose={() => setSelectedItem(null)}
                  />
                </div>
              )}
            </div>
          </div>

          {/* Mobile/Tablet Detail Panel (Overlay) */}
          {selectedItem && (
            <div className="lg:hidden">
              <DetailPanel
                item={selectedItem}
                onClose={() => setSelectedItem(null)}
              />
            </div>
          )}
        </main>
      </div>

      <MobileBottomNav />
      <div className="h-20 lg:hidden" /> {/* Spacer for bottom nav */}
    </div>
  );
}
