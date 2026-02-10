import { X, Calendar, ExternalLink, Bookmark, Share2 } from 'lucide-react';
import { NewsItem } from '../data/mockData';
import { format } from 'date-fns';

interface DetailPanelProps {
  item: NewsItem | null;
  onClose: () => void;
}

export function DetailPanel({ item, onClose }: DetailPanelProps) {
  if (!item) return null;

  const urgencyColors = {
    High: 'bg-red-100 text-red-700',
    Medium: 'bg-yellow-100 text-yellow-700',
    Low: 'bg-green-100 text-green-700',
  };

  return (
    <div className="fixed lg:sticky top-0 right-0 h-screen w-full lg:w-[480px] bg-white border-l border-gray-200 z-50 overflow-y-auto">
      <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
        <h2 className="text-[#2D2E2E]">Article Details</h2>
        <button
          onClick={onClose}
          className="p-2 hover:bg-[#F5F7F9] rounded-lg transition-colors"
        >
          <X className="w-5 h-5 text-[#6B6C6E]" />
        </button>
      </div>

      <div className="p-6">
        {/* Urgency Badge */}
        <span
          className={`inline-block px-3 py-1 rounded-full text-xs mb-4 ${
            urgencyColors[item.urgency]
          }`}
        >
          {item.urgency} Priority
        </span>

        {/* Title */}
        <h1 className="text-2xl text-[#2D2E2E] mb-4 leading-tight">
          {item.title}
        </h1>

        {/* Metadata */}
        <div className="space-y-3 mb-6 pb-6 border-b border-gray-200">
          {item.author && (
            <div>
              <span className="text-xs text-[#6B6C6E] block mb-1">Author(s)</span>
              <span className="text-sm text-[#2D2E2E]">{item.author}</span>
            </div>
          )}

          <div>
            <span className="text-xs text-[#6B6C6E] block mb-1">Publication Date</span>
            <div className="flex items-center gap-2 text-sm text-[#2D2E2E]">
              <Calendar className="w-4 h-4" />
              <span>{format(new Date(item.publishDate), 'MMMM dd, yyyy')}</span>
            </div>
          </div>

          {item.doi && (
            <div>
              <span className="text-xs text-[#6B6C6E] block mb-1">DOI</span>
              <div className="flex items-center gap-2 text-sm text-[#006D77]">
                <ExternalLink className="w-4 h-4" />
                <span className="font-mono">{item.doi}</span>
              </div>
            </div>
          )}

          <div>
            <span className="text-xs text-[#6B6C6E] block mb-1">Source</span>
            <span className="text-sm text-[#2D2E2E]">{item.sourceType}</span>
          </div>

          <div>
            <span className="text-xs text-[#6B6C6E] block mb-1">Subject Area</span>
            <span className="text-sm text-[#2D2E2E]">{item.subject}</span>
          </div>
        </div>

        {/* Description */}
        <div className="mb-6">
          <h3 className="text-sm text-[#6B6C6E] mb-2">Abstract</h3>
          <p className="text-[#2D2E2E] leading-relaxed">{item.description}</p>
        </div>

        {/* Additional Context */}
        <div className="mb-6 p-4 bg-[#F5F7F9] rounded-lg">
          <h3 className="text-sm text-[#2D2E2E] mb-2">Why This Matters</h3>
          <p className="text-sm text-[#6B6C6E] leading-relaxed">
            This publication has been flagged as {item.urgency.toLowerCase()} priority based on
            citation patterns, journal impact factor, and relevance to current research
            trends in {item.subject}.
          </p>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <button className="flex-1 py-3 px-4 bg-[#006D77] text-white rounded-lg hover:bg-[#005a63] transition-colors flex items-center justify-center gap-2">
            <Bookmark className="w-4 h-4" />
            Save to Library
          </button>
          <button className="py-3 px-4 border border-gray-200 rounded-lg hover:bg-[#F5F7F9] transition-colors">
            <Share2 className="w-5 h-5 text-[#6B6C6E]" />
          </button>
        </div>

        {/* Related Topics */}
        <div className="mt-6 pt-6 border-t border-gray-200">
          <h3 className="text-sm text-[#6B6C6E] mb-3">Related Topics</h3>
          <div className="flex flex-wrap gap-2">
            <span className="px-3 py-1 bg-white border border-gray-200 text-xs text-[#2D2E2E] rounded-full">
              {item.subject}
            </span>
            <span className="px-3 py-1 bg-white border border-gray-200 text-xs text-[#2D2E2E] rounded-full">
              {item.sourceType}
            </span>
            <span className="px-3 py-1 bg-white border border-gray-200 text-xs text-[#2D2E2E] rounded-full">
              Recent Publications
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
