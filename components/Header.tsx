import React from 'react';
import { Sprout, Leaf } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="bg-white border-b border-garden-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-garden-500 p-2 rounded-lg">
            <Sprout className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">Dream Garden</h1>
            <p className="text-xs text-slate-500 font-medium">Powered by Gemini 2.5</p>
          </div>
        </div>
        <a 
          href="#" 
          className="hidden sm:flex items-center gap-2 text-sm font-medium text-garden-700 bg-garden-50 px-4 py-2 rounded-full hover:bg-garden-100 transition-colors"
        >
          <Leaf className="h-4 w-4" />
          <span>Design Tips</span>
        </a>
      </div>
    </header>
  );
};

export default Header;
