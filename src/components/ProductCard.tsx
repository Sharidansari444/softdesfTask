import React from 'react';
import { Product } from '../types';
import Badge from './Badge';
import Rating from './Rating';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, }) => {

  return (
    <div className="bg-white rounded-lg shadow-card hover:shadow-card-hover  text-center transition-all duration-300 group relative">
      <div className="relative overflow-hidden  rounded-t-lg">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-64 object-cover "
          loading="lazy"
        />
        {product.isHot && (
          <div className="absolute top-2 left-2">
            <Badge variant="hot" text="HOT" />
          </div>
        )}
        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="flex flex-col gap-2">
          </div>
        </div>
      </div>
      <div className="p-4 w-full flex justify-center flex-col align-items-center">
        <h3 className="text-lg font-bold text-neutral-dark mb-2 line-clamp-2">
          {product.name}
        </h3>
        <div className="mb-3">
          <Rating value={product.ratingValue} count={product.ratingCount} />
        </div>
        <div className="flex items-center justify-between mb-3 px-16">
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-primary-blue">
              ${product.price.toFixed(2)}
            </span>
            {product.discountPrice && (
              <div className="flex items-center gap-2">
                <span className="text-sm text-neutral-grey line-through">
                  ${product.discountPrice.toFixed(2)}
                </span>
                {product.discountPercent && (
                  <Badge variant="discount" text={`${product.discountPercent}% Off`} />
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>

  );
};

export default ProductCard;
