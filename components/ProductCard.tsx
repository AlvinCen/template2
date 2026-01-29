import React from 'react';
import { Product } from '../types';
import { ShoppingBag, ChevronRight } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <div className="bg-white rounded-lg shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden flex flex-col h-full group">
      <div className="relative h-64 overflow-hidden bg-gray-100">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute top-4 right-4 bg-brand-orange text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
          {product.category}
        </div>
      </div>
      
      <div className="p-6 flex-1 flex flex-col">
        <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 min-h-[3.5rem]">
          {product.name}
        </h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-3">
          {product.description}
        </p>
        
        <div className="mt-auto">
          {product.features && (
            <div className="flex flex-wrap gap-2 mb-4">
              {product.features.slice(0, 3).map((feat, idx) => (
                <span key={idx} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                  {feat}
                </span>
              ))}
            </div>
          )}
          
          <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
            {product.priceRange ? (
              <span className="text-brand-orange font-bold text-lg">{product.priceRange}</span>
            ) : (
              <span className="text-gray-400 text-sm italic">Cek harga di toko</span>
            )}
            
            <a
              href={product.shopeeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center bg-gray-900 hover:bg-brand-orange text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
            >
              Beli <ShoppingBag size={16} className="ml-2" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;