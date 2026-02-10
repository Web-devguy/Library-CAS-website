import { Filter, X, ChevronDown } from 'lucide-react';
import { subjects, sourceTypes, urgencyLevels } from '../data/mockData';
import { useState } from 'react';

interface FilterSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  filters: {
    subject: string;
    sourceType: string;
    urgency: string;
  };
  onFilterChange: (filters: any) => void;
}

export function FilterSidebar({ isOpen, onClose, filters, onFilterChange }: FilterSidebarProps) {
  const [expandedSection, setExpandedSection] = useState<string | null>('subject');

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}
      
      {/* Sidebar */}
      <aside
        className={`
          fixed lg:sticky top-0 lg:top-[140px] left-0 h-screen lg:h-[calc(100vh-140px)] 
          w-80 bg-white border-r border-gray-200 z-50 lg:z-10
          transform transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          overflow-y-auto
        `}
      >
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <Filter className="w-5 h-5 text-[#006D77]" />
              <h2 className="text-[#2D2E2E]">Smart Filters</h2>
            </div>
            <button
              onClick={onClose}
              className="lg:hidden p-1 hover:bg-gray-100 rounded"
            >
              <X className="w-5 h-5 text-[#6B6C6E]" />
            </button>
          </div>

          {/* Subject Alerts */}
          <div className="mb-6">
            <button
              onClick={() => toggleSection('subject')}
              className="w-full flex items-center justify-between py-2 text-[#2D2E2E] hover:text-[#006D77] transition-colors"
            >
              <span className="font-medium">Subject Alerts</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  expandedSection === 'subject' ? 'rotate-180' : ''
                }`}
              />
            </button>
            {expandedSection === 'subject' && (
              <div className="mt-3 space-y-2">
                {subjects.map((subject) => (
                  <label
                    key={subject}
                    className="flex items-center gap-3 p-2 rounded hover:bg-[#F5F7F9] cursor-pointer transition-colors"
                  >
                    <input
                      type="radio"
                      name="subject"
                      checked={filters.subject === subject}
                      onChange={() => onFilterChange({ ...filters, subject })}
                      className="w-4 h-4 text-[#006D77] focus:ring-[#006D77] focus:ring-2"
                    />
                    <span className="text-sm text-[#2D2E2E]">{subject}</span>
                  </label>
                ))}
              </div>
            )}
          </div>

          {/* Source Type */}
          <div className="mb-6">
            <button
              onClick={() => toggleSection('sourceType')}
              className="w-full flex items-center justify-between py-2 text-[#2D2E2E] hover:text-[#006D77] transition-colors"
            >
              <span className="font-medium">Source Type</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  expandedSection === 'sourceType' ? 'rotate-180' : ''
                }`}
              />
            </button>
            {expandedSection === 'sourceType' && (
              <div className="mt-3 space-y-2">
                {sourceTypes.map((type) => (
                  <label
                    key={type}
                    className="flex items-center gap-3 p-2 rounded hover:bg-[#F5F7F9] cursor-pointer transition-colors"
                  >
                    <input
                      type="radio"
                      name="sourceType"
                      checked={filters.sourceType === type}
                      onChange={() => onFilterChange({ ...filters, sourceType: type })}
                      className="w-4 h-4 text-[#006D77] focus:ring-[#006D77] focus:ring-2"
                    />
                    <span className="text-sm text-[#2D2E2E]">{type}</span>
                  </label>
                ))}
              </div>
            )}
          </div>

          {/* Urgency Levels */}
          <div className="mb-6">
            <button
              onClick={() => toggleSection('urgency')}
              className="w-full flex items-center justify-between py-2 text-[#2D2E2E] hover:text-[#006D77] transition-colors"
            >
              <span className="font-medium">Urgency Level</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  expandedSection === 'urgency' ? 'rotate-180' : ''
                }`}
              />
            </button>
            {expandedSection === 'urgency' && (
              <div className="mt-3 space-y-2">
                {urgencyLevels.map((level) => (
                  <label
                    key={level}
                    className="flex items-center gap-3 p-2 rounded hover:bg-[#F5F7F9] cursor-pointer transition-colors"
                  >
                    <input
                      type="radio"
                      name="urgency"
                      checked={filters.urgency === level}
                      onChange={() => onFilterChange({ ...filters, urgency: level })}
                      className="w-4 h-4 text-[#006D77] focus:ring-[#006D77] focus:ring-2"
                    />
                    <span className="text-sm text-[#2D2E2E]">{level}</span>
                  </label>
                ))}
              </div>
            )}
          </div>

          {/* Reset Filters */}
          <button
            onClick={() =>
              onFilterChange({
                subject: 'All Subjects',
                sourceType: 'All Types',
                urgency: 'All Urgency',
              })
            }
            className="w-full py-2 px-4 text-sm text-[#006D77] border border-[#006D77] rounded-lg hover:bg-[#006D77] hover:text-white transition-all"
          >
            Reset All Filters
          </button>
        </div>
      </aside>
    </>
  );
}
