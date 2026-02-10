import { Calendar, ExternalLink, AlertCircle } from 'lucide-react';
import { NewsItem } from '../data/mockData';
import { format } from 'date-fns';

interface NewsCardProps {
  item: NewsItem;
  onClick: () => void;
  isSelected?: boolean;
}

export function NewsCard({ item, onClick, isSelected }: NewsCardProps) {
  const urgencyColors = {
    High: 'bg-red-100 text-red-700',
    Medium: 'bg-yellow-100 text-yellow-700',
    Low: 'bg-green-100 text-green-700',
  };

  const sourceTypeIcons = {
    Journal: '📄',
    'E-book': '📚',
    Podcast: '🎙️',
    Database: '💾',
  };

  return (
    <div
      onClick={onClick}
      className={`
        bg-white rounded-lg border transition-all cursor-pointer
        hover:shadow-lg hover:border-[#006D77] group
        ${isSelected ? 'border-[#006D77] shadow-lg' : 'border-gray-200'}
      `}
    >
      <div className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <span className="text-2xl">{sourceTypeIcons[item.sourceType]}</span>
          <span
            className={`px-3 py-1 rounded-full text-xs ${
              urgencyColors[item.urgency]
            }`}
          >
            {item.urgency}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-[#2D2E2E] mb-2 group-hover:text-[#006D77] transition-colors line-clamp-2">
          {item.title}
        </h3>

        {/* Description */}
        <p className="text-sm text-[#6B6C6E] mb-4 line-clamp-2">
          {item.description}
        </p>

        {/* Metadata */}
        <div className="space-y-2">
          {item.author && (
            <div className="flex items-center gap-2 text-xs text-[#6B6C6E]">
              <span className="font-medium">Author:</span>
              <span>{item.author}</span>
            </div>
          )}
          
          <div className="flex items-center gap-2 text-xs text-[#6B6C6E]">
            <Calendar className="w-3 h-3" />
            <span>{format(new Date(item.publishDate), 'MMM dd, yyyy')}</span>
          </div>

          {item.doi && (
            <div className="flex items-center gap-2 text-xs text-[#006D77]">
              <ExternalLink className="w-3 h-3" />
              <span className="font-mono">{item.doi}</span>
            </div>
          )}
        </div>

        {/* Tags */}
        <div className="flex items-center gap-2 mt-4 flex-wrap">
          <span className="px-2 py-1 bg-[#F5F7F9] text-[#006D77] text-xs rounded">
            {item.subject}
          </span>
          <span className="px-2 py-1 bg-[#F5F7F9] text-[#6B6C6E] text-xs rounded">
            {item.sourceType}
          </span>
        </div>
      </div>
    </div>
  );
}
