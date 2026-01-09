
import React from 'react';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-gray-100 flex flex-col">
      <header className="border-b border-white/10 py-6 glass-panel sticky top-0 z-50">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <i className="fas fa-magic text-white text-xl"></i>
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">ALCHEMIST</h1>
              <p className="text-xs text-gray-500 uppercase tracking-widest">Video Prompt Enhancer</p>
            </div>
          </div>
          <nav className="hidden md:flex gap-6 text-sm font-medium text-gray-400">
            <a href="#" className="hover:text-white transition-colors">Library</a>
            <a href="#" className="hover:text-white transition-colors">Tutorials</a>
            <a href="#" className="text-blue-400">Pro Access</a>
          </nav>
        </div>
      </header>
      <main className="flex-grow container mx-auto px-4 py-8">
        {children}
      </main>
      <footer className="py-8 border-t border-white/5 text-center text-gray-600 text-sm">
        <p>&copy; 2024 Alchemist AI. Crafted for Visionaries.</p>
      </footer>
    </div>
  );
};
