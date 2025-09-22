import React from 'react';

const Navbar: React.FC = () => {
  return (
    <nav className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center">
              <div className="w-10 h-10 bg-primary-blue rounded-2xl flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
              </div>
              <span className="ml-3 text-2xl font-bold text-neutral-dark">E-Comm</span>
            </div>
          </div>

          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <span className="text-neutral-dark hover:text-primary-blue px-3 py-2 text-sm font-medium transition-colors">
                HOME
              </span>
              <span className="text-neutral-dark hover:text-primary-blue px-3 py-2 text-sm font-medium transition-colors">
                BAG
              </span>
              <span className="text-neutral-dark hover:text-primary-blue px-3 py-2 text-sm font-medium transition-colors">
                SNEAKERS
              </span>
              <span className="text-neutral-dark hover:text-primary-blue px-3 py-2 text-sm font-medium transition-colors">
                BELT
              </span>
              <span className="text-neutral-dark hover:text-primary-blue px-3 py-2 text-sm font-medium transition-colors">
                CONTACT
              </span>
            </div>
          </div>

          <div className="flex items-center">
            <div className="flex items-center space-x-4">
              <div className="text-right flex gap-2  ">
                <div className="relative">
                  <div className="p-2 text-neutral-dark hover:text-primary-blue transition-colors">
                    <svg
                      className="w-6 h-6"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M3 6h2l3 9h8l3-6H6"
                      />
                      <circle cx="9" cy="20" r="1" stroke="currentColor" strokeWidth={1.5} fill="none" />
                      <circle cx="17" cy="20" r="1" stroke="currentColor" strokeWidth={1.5} fill="none" />
                    </svg>

                  </div>

                </div>
                <div className="text-sm font-medium text-neutral-dark mt-3">0 Items</div>
                <div className="text-sm text-neutral-dark opacity-50 mt-3">$0.00</div>
              </div>
            </div>
          </div>

          <div className="md:hidden">
            <button className="text-neutral-dark hover:text-primary-blue p-2">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
