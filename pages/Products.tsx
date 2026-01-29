import React, { useState } from 'react';
import { PRODUCTS } from '../constants';
import { ProductCategory } from '../types';
import ProductCard from '../components/ProductCard';
import { Filter } from 'lucide-react';

const ProductsPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', ...Object.values(ProductCategory)];

  const filteredProducts = activeCategory === 'All'
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === activeCategory);

  return (
    <div className="min-h-screen bg-brand-light py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-brand-dark mb-4">Katalog Produk</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Temukan berbagai jenis kandang berkualitas tinggi. Dari kandang ayam petelur skala industri hingga kandang hewan peliharaan minimalis.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border ${
                activeCategory === cat
                  ? 'bg-brand-dark text-white border-brand-dark shadow-md'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-brand-orange hover:text-brand-orange'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Results Info */}
        <div className="flex items-center justify-between mb-6">
          <span className="text-sm text-gray-500 font-medium">
            Menampilkan {filteredProducts.length} produk
          </span>
          <div className="flex items-center text-sm text-gray-500 md:hidden">
             <Filter size={14} className="mr-1" /> Filter aktif: {activeCategory}
          </div>
        </div>

        {/* Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-lg border border-dashed border-gray-300">
            <p className="text-gray-500 text-lg">Tidak ada produk ditemukan di kategori ini.</p>
            <button 
              onClick={() => setActiveCategory('All')} 
              className="mt-4 text-brand-orange hover:underline font-medium"
            >
              Lihat semua produk
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductsPage;