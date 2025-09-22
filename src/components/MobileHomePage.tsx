import React from 'react';
import { Product } from '../types';
import { mockProducts } from '../data/mockData';
import Badge from './Badge';
import Rating from './Rating';
import MobileNavbar from './MobileNavbar';

const MobileHomePage: React.FC = () => {
  const flashSaleProducts = mockProducts.filter(p => p.isHot).slice(0, 3);
  const megaSaleProducts = mockProducts.slice(0, 3);
  const recommendedProducts = mockProducts.slice(0, 4);

  const categories = [
    { id: 'shirt', name: 'Man Shirt', icon: '👔' },
    { id: 'dress', name: 'Dress', icon: '👗' },
    { id: 'bag', name: 'Woman Bag', icon: '👜' },
    { id: 'shoes', name: 'Man Shoes', icon: '👟' },
    { id: 'heels', name: 'High Heels', icon: '👠' }
  ];

  return (
    <div className="min-h-screen bg-white">
      <MobileNavbar />
      <div className="relative mx-4 mt-4 mb-6">
        <div className="relative h-52 rounded-lg overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=200&fit=crop"
            alt="Super Flash Sale"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-4 left-6 text-white">
            <h2 className="text-2xl font-bold mb-2">
              Super Flash Sale<br />
              50% Off
            </h2>
            <div className="flex items-center gap-2">
              <div className="bg-white rounded px-2 py-1">
                <span className="text-black font-bold text-sm">08</span>
              </div>
              <span className="text-white font-bold">:</span>
              <div className="bg-white rounded px-2 py-1">
                <span className="text-black font-bold text-sm">34</span>
              </div>
              <span className="text-white font-bold">:</span>
              <div className="bg-white rounded px-2 py-1">
                <span className="text-black font-bold text-sm">52</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex justify-center gap-2 mt-4">
          {[false, false, true, false, false].map((active, index) => (
            <div
              key={index}
              className={`w-2 h-2 rounded-full ${
                active ? 'bg-primary-blue' : 'bg-neutral-light'
              }`}
            />
          ))}
        </div>
      </div>

      <div className="px-4 mb-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-sm font-bold text-neutral-dark">Category</h3>
          <a href="#" className="text-sm font-bold text-primary-blue">More Category</a>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
          {categories.map((category) => (
            <div key={category.id} className="flex flex-col items-center gap-2 min-w-[70px] flex-shrink-0">
              <div className="w-16 h-16 bg-white border border-neutral-light rounded-full flex items-center justify-center shadow-sm">
                <span className="text-2xl">{category.icon}</span>
              </div>
              <span className="text-xs text-neutral-grey text-center">{category.name}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="px-4 mb-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-sm font-bold text-neutral-dark">Flash Sale</h3>
          <a href="#" className="text-sm font-bold text-primary-blue">See More</a>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
          {flashSaleProducts.map((product) => (
            <div key={product.id} className="bg-white border border-neutral-light rounded-lg p-4 min-w-[140px] flex-shrink-0 shadow-sm">
              <img
                src={product.imageUrl}
                alt={product.name}
                className="w-full h-28 object-cover rounded mb-2"
              />
              <h4 className="text-xs font-bold text-neutral-dark mb-2 line-clamp-2">
                FS - {product.name}
              </h4>
              <div className="text-sm font-bold text-primary-blue mb-1">
                ${product.price.toFixed(2)}
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-neutral-grey line-through">
                  ${product.discountPrice?.toFixed(2)}
                </span>
                <Badge variant="discount" text={`${product.discountPercent}% Off`} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="px-4 mb-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-sm font-bold text-neutral-dark">Mega Sale</h3>
          <a href="#" className="text-sm font-bold text-primary-blue">See More</a>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
          {megaSaleProducts.map((product) => (
            <div key={product.id} className="bg-white border border-neutral-light rounded-lg p-4 min-w-[140px] flex-shrink-0 shadow-sm">
              <img
                src={product.imageUrl}
                alt={product.name}
                className="w-full h-28 object-cover rounded mb-2"
              />
              <h4 className="text-xs font-bold text-neutral-dark mb-2 line-clamp-2">
                MS - {product.name}
              </h4>
              <div className="text-sm font-bold text-primary-blue mb-1">
                ${product.price.toFixed(2)}
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-neutral-grey line-through">
                  ${product.discountPrice?.toFixed(2)}
                </span>
                <Badge variant="discount" text={`${product.discountPercent}% Off`} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="relative mx-4 mb-6">
        <div className="relative h-52 rounded-lg overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=200&fit=crop"
            alt="Recommended Product"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-4 left-6 text-white">
            <h2 className="text-2xl font-bold mb-2">
              Recomended<br />
              Product
            </h2>
            <p className="text-sm">We recommend the best for you</p>
          </div>
        </div>
      </div>

      <div className="px-4 mb-6">
        <div className="grid grid-cols-2 gap-4">
          {recommendedProducts.map((product) => (
            <div key={product.id} className="bg-white border border-neutral-light rounded-lg p-4">
              <img
                src={product.imageUrl}
                alt={product.name}
                className="w-full h-32 object-cover rounded mb-3"
              />
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-neutral-dark line-clamp-2">
                  {product.name} ENG
                </h4>
                <Rating value={product.ratingValue} count={product.ratingCount} size="sm" />
                <div className="text-sm font-bold text-primary-blue">
                  ${product.price.toFixed(2)}
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-neutral-grey line-through">
                    ${product.discountPrice?.toFixed(2)}
                  </span>
                  <Badge variant="discount" text={`${product.discountPercent}% Off`} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MobileHomePage;
