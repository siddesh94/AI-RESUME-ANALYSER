import React from 'react';

interface LoaderProps {
  visible: boolean;
}

const Loader: React.FC<LoaderProps> = ({ visible }) => {
  if (!visible) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm">
      <div className="flex flex-col items-center gap-4 rounded-3xl border border-white/10 bg-slate-800/90 px-8 py-10 shadow-2xl shadow-slate-950/40">
        <div className="flex h-16 w-16 items-center justify-center rounded-full border-4 border-white/10 border-t-white animate-spin" />
        <p className="text-sm font-medium uppercase tracking-[0.28em] text-slate-100 opacity-90">
          Loading...
        </p>
      </div>
    </div>
  );
};

export default Loader;
