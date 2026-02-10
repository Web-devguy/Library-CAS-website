import { TrendingUp } from 'lucide-react';
import { trendingTopics } from '../data/mockData';
import { LineChart, Line, ResponsiveContainer } from 'recharts';

export function DiscoverySection() {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
      <div className="flex items-center gap-2 mb-6">
        <TrendingUp className="w-5 h-5 text-[#006D77]" />
        <h2 className="text-[#2D2E2E]">Trending Topics in the Collection</h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {trendingTopics.map((topic) => {
          const data = topic.trend.map((value, index) => ({ value, index }));
          const isRising = topic.trend[topic.trend.length - 1] > topic.trend[0];

          return (
            <div
              key={topic.topic}
              className="p-4 bg-[#F5F7F9] rounded-lg hover:bg-[#EDF6F9] transition-colors cursor-pointer"
            >
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h3 className="text-sm text-[#2D2E2E] mb-1">{topic.topic}</h3>
                  <p className="text-xs text-[#6B6C6E]">
                    {topic.count} publications this month
                  </p>
                </div>
                <span
                  className={`text-xs px-2 py-1 rounded ${
                    isRising
                      ? 'bg-green-100 text-green-700'
                      : 'bg-gray-200 text-gray-600'
                  }`}
                >
                  {isRising ? '↑' : '→'}
                </span>
              </div>

              <div className="h-12 mt-3">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={data}>
                    <Line
                      type="monotone"
                      dataKey="value"
                      stroke="#006D77"
                      strokeWidth={2}
                      dot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
