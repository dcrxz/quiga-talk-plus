import React from 'react';
import { SessionConfig } from '../types/quiga';

interface VibeSelectorProps {
  onStart: (config: SessionConfig) => void;
}

const VibeSelector: React.FC<VibeSelectorProps> = ({ onStart }) => {
  const [group, setGroup] = React.useState<'Friends' | 'Couples' | 'Family' | 'Team' | 'Solo'>('Friends');
  const [depth, setDepth] = React.useState<'Light & Playful' | 'Warm & Nostalgic' | 'Deep & Honest'>('Light & Playful');
  const [language, setLanguage] = React.useState<'English' | '한국어' | 'Tagalog'>('English');

  return (
    <div className="max-w-md mx-auto p-4 bg-white rounded-lg shadow-md">
      <h2 className="text-xl font-bold mb-4">Select Your Vibe</h2>
      <div className="flex flex-col space-y-4">
        <div>
          <label htmlFor="group" className="block text-sm font-medium text-gray-700">Who&apos;s Talking</label>
          <select
            id="group"
            value={group}
            onChange={(e) => setGroup(e.target.value as 'Friends' | 'Couples' | 'Family' | 'Team' | 'Solo')}
            className="mt-1 block w-full py-2 px-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          >
            <option value="Friends">Friends</option>
            <option value="Couples">Couples</option>
            <option value="Family">Family</option>
            <option value="Team">Team</option>
            <option value="Solo">Solo</option>
          </select>
        </div>
        <div>
          <label htmlFor="depth" className="block text-sm font-medium text-gray-700">Energy / Depth</label>
          <select
            id="depth"
            value={depth}
            onChange={(e) => setDepth(e.target.value as 'Light & Playful' | 'Warm & Nostalgic' | 'Deep & Honest')}
            className="mt-1 block w-full py-2 px-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          >
            <option value="Light & Playful">Light & Playful</option>
            <option value="Warm & Nostalgic">Warm & Nostalgic</option>
            <option value="Deep & Honest">Deep & Honest</option>
          </select>
        </div>
        <div>
          <label htmlFor="language" className="block text-sm font-medium text-gray-700">Language</label>
          <select
            id="language"
            value={language}
            onChange={(e) => setLanguage(e.target.value as 'English' | '한국어' | 'Tagalog')}
            className="mt-1 block w-full py-2 px-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          >
            <option value="English">English</option>
            <option value="한국어">한국어</option>
            <option value="Tagalog">Tagalog</option>
          </select>
        </div>
      </div>
      <button
        onClick={() => onStart({ group, depth, language })}
        className="mt-4 w-full bg-indigo-600 text-white py-2 px-4 rounded-md shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
      >
        Start Session
      </button>
    </div>
  );
};

export { VibeSelector };
