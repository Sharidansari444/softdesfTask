import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import ProductGrid from '../components/ProductGrid';
import PaginationUI from '../components/paginate';
import FilterPanel from '../components/FilterPanel';
import Footer from '../components/Footer';
import MobileHomePage from '../components/MobileHomePage';
import { Product, FilterState, SortOption, PaginationState } from '../types';
import { mockProducts } from '../data/mockData';
import shose from '../assets/shose.png';

const ProductListingPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products] = useState<Product[]>(mockProducts);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [selected, setSelected] = useState("blue");

  type DealItem = {
    name: string;
    count: number;
    active?: boolean;
  };
  const deals: DealItem[] = [
    { name: "Nike", count: 2 },
    { name: "Airmax", count: 48, active: true },
    { name: "Nike", count: 14 },
    { name: "Adidas", count: 15 },
    { name: "Vans", count: 23 },
    { name: "All Stars", count: 1 },
    { name: "Adidas", count: 95 },

  ];
  type Brand = {
    name: string;
    count: number;
  };
  const brands: Brand[] = [
    { name: "Nike", count: 99 },
     { name: "Nike", count: 99 },
    { name: "Adidas", count: 99 },
    { name: "Siemens", count: 99 },
  ];
  const colors = [
    { name: "blue", hex: "bg-blue-500" },
    { name: "red", hex: "bg-red-500" },
    { name: "black", hex: "bg-black" },
    { name: "yellow", hex: "bg-yellow-400" },
    { name: "pink", hex: "bg-pink-500" },
    { name: "gray", hex: "bg-gray-300" },
  ];
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);

    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const [filters, setFilters] = useState<FilterState>({
    brands: searchParams.get('brands')?.split(',').filter(Boolean) || [],
    colors: searchParams.get('colors')?.split(',').filter(Boolean) || [],
    priceRange: {
      min: parseInt(searchParams.get('minPrice') || '0'),
      max: parseInt(searchParams.get('maxPrice') || '1000')
    },
    hotDeals: searchParams.get('hotDeals') === 'true',
    categories: searchParams.get('categories')?.split(',').filter(Boolean) || []
  });

  const [sortOption, setSortOption] = useState<SortOption>({
    field: (searchParams.get('sortBy') as 'name' | 'price' | 'popularity') || 'name',
    direction: (searchParams.get('sortDir') as 'asc' | 'desc') || 'asc'
  });

  const [pagination, setPagination] = useState<PaginationState>({
    currentPage: parseInt(searchParams.get('page') || '1'),
    itemsPerPage: parseInt(searchParams.get('perPage') || '12'),
    totalItems: products.length
  });

  const filteredAndSortedProducts = useMemo(() => {
    let filtered = products.filter(product => {
      if (filters.brands.length > 0 && !filters.brands.includes(product.brand.toLowerCase())) {
        return false;
      }

      if (filters.colors.length > 0 && !filters.colors.some(color =>
        product.colors.some(productColor =>
          productColor.toLowerCase().includes(color.toLowerCase())
        )
      )) {
        return false;
      }

      if (product.price < filters.priceRange.min || product.price > filters.priceRange.max) {
        return false;
      }

      if (filters.hotDeals && !product.isHot) {
        return false;
      }

      if (filters.categories.length > 0 && !filters.categories.includes(product.category.toLowerCase())) {
        return false;
      }

      return true;
    });

    filtered.sort((a, b) => {
      let aValue: string | number;
      let bValue: string | number;

      switch (sortOption.field) {
        case 'name':
          aValue = a.name.toLowerCase();
          bValue = b.name.toLowerCase();
          break;
        case 'price':
          aValue = a.price;
          bValue = b.price;
          break;
        case 'popularity':
          aValue = a.ratingCount;
          bValue = b.ratingCount;
          break;
        default:
          aValue = a.name.toLowerCase();
          bValue = b.name.toLowerCase();
      }

      if (aValue < bValue) return sortOption.direction === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortOption.direction === 'asc' ? 1 : -1;
      return 0;
    });

    return filtered;
  }, [products, filters, sortOption]);

  useEffect(() => {
    setPagination(prev => ({
      ...prev,
      totalItems: filteredAndSortedProducts.length,
      currentPage: 1
    }));
  }, [filteredAndSortedProducts]);

  const paginatedProducts = useMemo(() => {
    const startIndex = (pagination.currentPage - 1) * pagination.itemsPerPage;
    const endIndex = startIndex + pagination.itemsPerPage;
    return filteredAndSortedProducts.slice(startIndex, endIndex);
  }, [filteredAndSortedProducts, pagination]);

  useEffect(() => {
    const params = new URLSearchParams();

    if (filters.brands.length > 0) params.set('brands', filters.brands.join(','));
    if (filters.colors.length > 0) params.set('colors', filters.colors.join(','));
    if (filters.priceRange.min > 0) params.set('minPrice', filters.priceRange.min.toString());
    if (filters.priceRange.max < 1000) params.set('maxPrice', filters.priceRange.max.toString());
    if (filters.hotDeals) params.set('hotDeals', 'true');
    if (filters.categories.length > 0) params.set('categories', filters.categories.join(','));

    params.set('sortBy', sortOption.field);
    params.set('sortDir', sortOption.direction);
    params.set('page', pagination.currentPage.toString());
    params.set('perPage', pagination.itemsPerPage.toString());

    setSearchParams(params);
  }, [filters, sortOption, pagination, setSearchParams]);

  const handleFilterChange = (newFilters: Partial<FilterState>) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
  };

  const handleSortChange = (newSort: SortOption) => {
    setSortOption(newSort);
  };

  const handlePaginationChange = (newPagination: Partial<PaginationState>) => {
    setPagination(prev => ({ ...prev, ...newPagination }));
  };

  const handleResetFilters = () => {
    setFilters({
      brands: [],
      colors: [],
      priceRange: { min: 0, max: 1000 },
      hotDeals: false,
      categories: []
    });
  };

  // Show mobile design for mobile devices
  if (isMobile) {
    return <MobileHomePage />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="flex mt-6 ">
        <div className='flex w-[355px]  align-items-center flex-col ' >


          <aside
            className="bg-gray-200 rounded-lg shadow ml-4 p-4"
            style={{ width: "340px", height: "548px", opacity: 1 }}
          >
            <h2 className="text-lg font-semibold mb-4">Hot Deals</h2>
            <ul className="space-y-4">
              {deals.map((item, index) => (
                <li key={index} className="flex justify-between items-center  p-3">
                  <span
                    className={`text-[18px] text-base ${item.active ? "text-blue-500" : "text-gray-800"
                      }`}
                  >
                    {item.name}
                  </span>
                  <span
                    className={`text-sm ${item.active ? "text-blue-500" : "text-gray-400"
                      }`}
                  >
                    {item.count}
                  </span>
                </li>
              ))}
            </ul>
          </aside>
          <div
            className="bg-gray-200 rounded-lg mt-10 ml-4 shadow p-4 "
            style={{ width: "340px", height: "150px" }}
          >
            <h2 className="text-[18px] font-semibold mb-4">PRICES</h2>

            <div className="flex justify-between text-[18px] items-center mb-3">
              <span className="text-gray-700">Range:</span>
              <span className="text-gray-800 font-medium">
                $13.99 - $25.99
              </span>
            </div>

            <div
              className="relative mt-8 bg-gray-100 rounded"
              style={{ width: "304px", opacity: 1 }}
            >
              <div className="absolute top-1/2  -translate-y-1/2 w-full h-1.5 bg-gray-300 rounded"></div>

              <div
                className="absolute top-1/2 -translate-y-1/2 h-1.5 bg-blue-500 rounded"
                style={{ left: "8%", right: "0%" }}
              ></div>

              <div className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-blue-500 rounded-full left-[8%]"></div>

              <div className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-blue-500 rounded-full right-[0%]"></div>
            </div>
          </div>
          <div
            className="w-[340px] mt-8 h-[144px] bg-gray-200 ml-4 rounded-lg shadow-sm flex flex-col justify-center px-6"
            style={{ opacity: 1 }}
          >
            <span className="text-black font-medium mb-4">COLOR</span>

            <div className="flex gap-6">
              {colors.map((color) => (
                <button
                  key={color.name}
                  onClick={() => setSelected(color.name)}
                  className={`w-7 h-7 rounded-full ${color.hex} flex items-center justify-center 
              ${selected === color.name ? "ring-2 ring-blue-400 ring-offset-2" : ""}`}
                />
              ))}
            </div>

          </div>
          <div
            className="w-[340px] h-[300px] bg-gray-200 ml-4 mt-8 rounded-lg text-[18px] shadow-sm p-6"
            style={{ opacity: 1 }}
          >
            {/* Title */}
            <h2 className="text-black font-semibold mb-6">BRAND</h2>

            {/* List of brands */}
            <ul className="space-y-4">
        
                <li className="flex justify-between items-center cursor-pointer">
                  <span
                    className="text-black">
                      Nike
                  </span>
                  <span className= "text-sm  text-black">
                    99
                  </span>
                </li>
            
            </ul>
              <ul className="space-y-4 mt-4 text-blue-500">
        
                <li className="flex justify-between items-center cursor-pointer">
                  <span>
                      Nike
                  </span>
                  <span className= "text-sm ">
                    99
                  </span>
                </li>
            
            </ul>
              <ul className="space-y-4 mt-4">
        
                <li className="flex justify-between items-center cursor-pointer">
                  <span
                    className="text-black">
                      Adidas
                  </span>
                  <span className= "text-sm  text-black">
                    99
                  </span>
                </li>
            
            </ul>
              <ul className="space-y-4 mt-4 ">
        
                <li className="flex justify-between items-center cursor-pointer">
                  <span
                    className="text-black">
                      Siemens
                  </span>
                  <span className= "text-sm  text-black">
                    99
                  </span>
                </li>
            
            </ul>
          </div>
          <div className='w-[340px] flex justify-center align-items-center h-[69px] bg-gray-200 ml-4 mt-9 rounded-lg shadow-sm p-6'>
            <span>
              MORE
            </span>

          </div>
        </div>
        {/* Sidebar */}
        {/* <Sidebar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
          filters={filters}
          onFilterChange={handleFilterChange}
          onResetFilters={handleResetFilters}
        /> */}

        {/* Main Content */}
        <div className="flex-1  ">
          <section className="w-[1140px] ml-5 h-[350px] bg-[#3BBDFE] flex items-center justify-between px-12 opacity-100">
            {/* Left Content */}
            <div className="max-w-md text-white">
              <h1 className="text-[30px]  leading-snug">
                Adidas Men Running <br />
                <span className="text-4xl">Sneakers</span>
              </h1>
              <p className="mt-2 text-[14px] font-normal opacity-90 font-Poppins">
                Performance and design. Taken right to the edge.
              </p>
              <button className="mt-6 text-sm font-bold border-b-2 border-white hover:text-black hover:border-black transition">
                SHOP NOW
              </button>
            </div>

            {/* Right Image */}
            <div className="flex-shrink-0">
              <img
                src={shose}
                alt="Adidas Sneakers"
                className="w-[442.7638854980469px] opacity-1  h-auto object-contain" style={{ transform: 'scaleX(-1)' }}
              />
            </div>
          </section>
          <FilterPanel
            onOpenSidebar={() => setIsSidebarOpen(true)}
            sortOption={sortOption}
            onSortChange={handleSortChange}
            pagination={pagination}
            onPaginationChange={handlePaginationChange}
            totalItems={filteredAndSortedProducts.length}
          />

          <ProductGrid
            products={paginatedProducts}
            isLoading={isLoading}

          />
          <PaginationUI />
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ProductListingPage;
