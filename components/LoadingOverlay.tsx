import React from 'react';
import { Loader2 } from 'lucide-react';

const LoadingOverlay: React.FC = () => {
  return (
    <div className="absolute inset-0 bg-white/80 backdrop-blur-sm z-20 flex items-center justify-center rounded-xl">
      <div className="text-center">
        <Loader2 className="h-12 w-12 text-garden-600 animate-spin mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-slate-900">Designing your garden...</h3>
        <p className="text-slate-500 text-sm">This may take a few seconds</p>
      </div>
    </div>
  );
};

export default LoadingOverlay;
