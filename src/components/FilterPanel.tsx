import React from 'react';
import { SortOption, PaginationState } from '../types';

interface FilterPanelProps {
  onOpenSidebar: () => void;
  sortOption: SortOption;
  onSortChange: (sort: SortOption) => void;
  pagination: PaginationState;
  onPaginationChange: (pagination: Partial<PaginationState>) => void;
  totalItems: number;
}

const FilterPanel: React.FC<FilterPanelProps> = ({
  onOpenSidebar,
  sortOption,
  onSortChange,
  pagination,
  onPaginationChange,
  totalItems
}) => {
  const sortOptions = [
    { value: 'name', label: 'Name' },
    { value: 'price', label: 'Price' },
    { value: 'popularity', label: 'Popularity' }
  ];

  const itemsPerPageOptions = [12, 24, 36, 48];

  const handleSortFieldChange = (field: string) => {
    onSortChange({
      field: field as 'name' | 'price' | 'popularity',
      direction: sortOption.direction
    });
  };

  const handleSortDirectionChange = () => {
    onSortChange({
      field: sortOption.field,
      direction: sortOption.direction === 'asc' ? 'desc' : 'asc'
    });
  };

  const handleItemsPerPageChange = (itemsPerPage: number) => {
    onPaginationChange({
      itemsPerPage,
      currentPage: 1 
    });
  };

  return (
    <div className="bg-gray-200 border-b bg-gray-100 mt-3 border-gray-200 ml-5  py-3 w-[1140.52px] ">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center ">
          <div className="text-sm text-neutral-dark  ml-3 w-[50px]" >
            {totalItems} Items
          </div>

          <div className="flex items-center flex-row gap-6">

            <div className="flex items-center ml-10  ">
              <span className="text-sm text-neutral-dark w-[50px] ">Sort By</span>
              <div className="relative">
                <select
                  value={sortOption.field}
                  onChange={(e) => handleSortFieldChange(e.target.value)}
                  className="appearance-none bg-white border border-gray-300 rounded py-1.5 text-sm focus:ring-2 focus:ring-primary-blue focus:border-transparent"
                >
                  {sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
                  <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>

            <div className="flex ml-5 items-center gap-2">
              <span className="text-sm text-neutral-dark ">Show</span>
              <div className="relative">
                <select
                  value={pagination.itemsPerPage}
                  onChange={(e) => handleItemsPerPageChange(parseInt(e.target.value))}
                  className="appearance-none bg-white border border-gray-300 rounded px-3 py-1.5 pr-8 text-sm focus:ring-2 focus:ring-primary-blue focus:border-transparent"
                >
                  {itemsPerPageOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
                  <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>

            <div className="flex items-center ml-[680px] border border-gray-300 rounded overflow-hidden">
              <button className="p-2 bg-primary-blue text-white hover:bg-blue-600 transition-colors">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                </svg>
              </button>
              <button className="p-2 text-gray-500 hover:bg-gray-100 transition-colors">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>


  );
};

export default FilterPanel;
