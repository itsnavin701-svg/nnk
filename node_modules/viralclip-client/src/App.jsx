import { Outlet } from 'react-router-dom';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900">
      <nav className="border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-md bg-primary flex items-center justify-center">
              <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 7c-.57 0-1.08.23-1.5.64l2.97 2.97c.39.39.39 1.02 0 1.41l-2.97 2.97c-.41.41-.83.64-1.27.64s-.86-.23-1.27-.64L12 15l-2.65-2.65c-.44-.44-.65-1.06-.65-1.71s.21-1.27.65-1.71l2.34-2.34c.19-.19.44-.3.71-.3s.52.1.71.3l2.34 2.34c.19.19.3.45.3.71s-.1.52-.3.71L12 7Zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3Zm0 12.25c-2.01 0-3.65-1.65-3.65-3.68s1.64-3.68 3.65-3.68 3.65 1.65 3.65 3.68s-1.64 3.68-3.65 3.68Z" />
              </svg>
            </div>
            <span className="text-xl font-bold text-primary">VIRALCLIP</span>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <a href="#!" className="text-gray-600 hover:text-primary dark:text-gray-300 dark:hover:text-primary">Features</a>
            <a href="#!" className="text-gray-600 hover:text-primary dark:text-gray-300 dark:hover:text-primary">Docs</a>
          </div>
          <div className="flex items-center gap-3">
            <a href="#!" className="text-sm font-medium text-primary">Sign in</a>
            <button className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary-dark transition-colors">
              Get Started
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 py-6">
        <Outlet />
      </main>
    </div>
  );
}