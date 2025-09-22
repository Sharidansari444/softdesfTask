export interface Product {
  id: string;
  name: string;
  price: number;
  discountPrice?: number;
  discountPercent?: number;
  ratingValue: number;
  ratingCount: number;
  isHot: boolean;
  colors: string[];
  category: string;
  imageUrl: string;
  brand: string;
}

export interface FilterState {
  brands: string[];
  colors: string[];
  priceRange: {
    min: number;
    max: number;
  };
  hotDeals: boolean;
  categories: string[];
}

export interface SortOption {
  field: 'name' | 'price' | 'popularity';
  direction: 'asc' | 'desc';
}

export interface PaginationState {
  currentPage: number;
  itemsPerPage: number;
  totalItems: number;
}

export interface FilterOption {
  id: string;
  label: string;
  count?: number;
  isSelected: boolean;
}

export interface ColorOption {
  id: string;
  color: string;
  isSelected: boolean;
}

export interface SidebarSection {
  id: string;
  title: string;
  isExpanded: boolean;
  options: FilterOption[] | ColorOption[];
  type: 'checkbox' | 'color' | 'range';
}

export interface QuickAction {
  id: string;
  icon: string;
  label: string;
  onClick: () => void;
}
