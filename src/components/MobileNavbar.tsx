import React from 'react';

const MobileNavbar: React.FC = () => {
  return (
  <nav className="hidden md:block bg-white shadow-sm border-b border-gray-200 px-4 py-3">
  <div className="flex justify-between items-center">
    <div className="flex items-center">
      <div className="w-8 h-8 bg-primary-blue rounded-2xl flex items-center justify-center">
        <svg
          className="w-5 h-5 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
          />
        </svg>
      </div>
      <span className="ml-2 text-lg font-bold text-neutral-dark">E-Comm</span>
    </div>

    <div className="flex items-center space-x-3">
      <div className="text-right">
        <div className="text-xs font-medium text-neutral-dark">0 Items</div>
        <div className="text-xs text-neutral-dark opacity-50">$0.00</div>
      </div>
      <div className="relative">
        <button className="p-2 text-neutral-dark hover:text-primary-blue transition-colors">
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6m8 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v4.01"
            />
          </svg>
        </button>
        <span className="absolute -top-1 -right-1 bg-primary-red text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
          0
        </span>
      </div>
    </div>
  </div>
</nav>

  );
};

export default MobileNavbar;

