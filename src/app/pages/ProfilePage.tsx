import { User as UserIcon, Bell, Mail, Settings } from 'lucide-react';
import { Header } from '../components/Header';
import { MobileBottomNav } from '../components/MobileBottomNav';
import { useState } from 'react';

export function ProfilePage() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="min-h-screen bg-[#F5F7F9]">
      <Header onSearch={setSearchQuery} searchQuery={searchQuery} />

      <main className="max-w-[1200px] mx-auto p-4 sm:p-6 lg:p-8">
        <div className="flex items-center gap-3 mb-8">
          <UserIcon className="w-6 h-6 text-[#006D77]" />
          <h1 className="text-2xl text-[#2D2E2E]">Profile & Settings</h1>
        </div>

        {/* Profile Card */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
          <div className="flex items-start gap-4">
            <div className="w-20 h-20 rounded-full bg-[#006D77] flex items-center justify-center text-white text-2xl">
              JD
            </div>
            <div className="flex-1">
              <h2 className="text-xl text-[#2D2E2E] mb-1">Dr. Jane Doe</h2>
              <p className="text-sm text-[#6B6C6E] mb-3">Research Associate, University Library</p>
              <p className="text-sm text-[#6B6C6E]">jane.doe@university.edu</p>
            </div>
          </div>
        </div>

        {/* Research Interests */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
          <h3 className="text-lg text-[#2D2E2E] mb-4">Research Interests</h3>
          <div className="flex flex-wrap gap-2">
            <span className="px-3 py-2 bg-[#F5F7F9] text-[#006D77] text-sm rounded-lg">
              Quantum Computing
            </span>
            <span className="px-3 py-2 bg-[#F5F7F9] text-[#006D77] text-sm rounded-lg">
              Machine Learning
            </span>
            <span className="px-3 py-2 bg-[#F5F7F9] text-[#006D77] text-sm rounded-lg">
              Climate Science
            </span>
            <button className="px-3 py-2 border border-[#006D77] text-[#006D77] text-sm rounded-lg hover:bg-[#006D77] hover:text-white transition-colors">
              + Add Interest
            </button>
          </div>
        </div>

        {/* Notification Settings */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
          <div className="flex items-center gap-2 mb-4">
            <Bell className="w-5 h-5 text-[#006D77]" />
            <h3 className="text-lg text-[#2D2E2E]">Notification Preferences</h3>
          </div>
          
          <div className="space-y-4">
            <label className="flex items-center justify-between cursor-pointer">
              <div>
                <div className="text-sm text-[#2D2E2E] mb-1">Email Alerts</div>
                <div className="text-xs text-[#6B6C6E]">Receive daily digest of new publications</div>
              </div>
              <input
                type="checkbox"
                defaultChecked
                className="w-5 h-5 text-[#006D77] rounded focus:ring-[#006D77]"
              />
            </label>

            <label className="flex items-center justify-between cursor-pointer">
              <div>
                <div className="text-sm text-[#2D2E2E] mb-1">High Priority Alerts</div>
                <div className="text-xs text-[#6B6C6E]">Instant notifications for urgent items</div>
              </div>
              <input
                type="checkbox"
                defaultChecked
                className="w-5 h-5 text-[#006D77] rounded focus:ring-[#006D77]"
              />
            </label>

            <label className="flex items-center justify-between cursor-pointer">
              <div>
                <div className="text-sm text-[#2D2E2E] mb-1">Weekly Summary</div>
                <div className="text-xs text-[#6B6C6E]">Get a weekly overview of trending topics</div>
              </div>
              <input
                type="checkbox"
                className="w-5 h-5 text-[#006D77] rounded focus:ring-[#006D77]"
              />
            </label>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white rounded-lg border border-gray-200 p-6 text-center">
            <div className="text-3xl text-[#006D77] mb-2">127</div>
            <div className="text-sm text-[#6B6C6E]">Saved Items</div>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-6 text-center">
            <div className="text-3xl text-[#006D77] mb-2">43</div>
            <div className="text-sm text-[#6B6C6E]">Saved Searches</div>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-6 text-center">
            <div className="text-3xl text-[#006D77] mb-2">8</div>
            <div className="text-sm text-[#6B6C6E]">Active Alerts</div>
          </div>
        </div>
      </main>

      <MobileBottomNav />
      <div className="h-20 lg:hidden" />
    </div>
  );
}
