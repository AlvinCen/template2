import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, ExternalLink } from 'lucide-react';
import { PRODUCTS, FEATURES, COMPANY_INFO, MARKETPLACES } from '../constants';
import ProductCard from '../components/ProductCard';

const Home: React.FC = () => {
  const featuredProducts = PRODUCTS.slice(0, 3); // Take first 3 as featured

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-brand-dark text-white pt-20 pb-24 px-4 overflow-hidden">
        {/* Abstract Background */}
        <div className="absolute inset-0 z-0 opacity-20 bg-gray-900 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gray-700 via-gray-900 to-black"></div>
        
        <div className="max-w-7xl mx-auto relative z-10 text-center md:text-left md:flex items-center justify-between">
          <div className="md:w-1/2">
            <div className="inline-block bg-brand-orange bg-opacity-20 text-brand-orange px-4 py-1 rounded-full text-sm font-semibold mb-6 border border-brand-orange">
              Fabrikasi Kandang Terpercaya Sejak 2010
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 leading-tight">
              SiPaling Kandang <br />
              <span className="text-brand-orange">Mengerti Hewan Anda</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl leading-relaxed">
              Solusi kandang modern, kokoh, dan fungsional untuk Ayam Petelur, Puyuh, dan hewan peliharaan lainnya. 
              Desain segmented yang praktis dengan material galvanis anti karat.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Link
                to="/produk"
                className="bg-brand-orange hover:bg-orange-700 text-white px-8 py-3 rounded-md text-lg font-bold transition flex items-center justify-center"
              >
                Lihat Produk
                <ArrowRight size={20} className="ml-2" />
              </Link>
              <a
                href={COMPANY_INFO.shopeeUrl}
                target="_blank"
                rel="noreferrer"
                className="bg-transparent border-2 border-white hover:bg-white hover:text-brand-dark text-white px-8 py-3 rounded-md text-lg font-bold transition flex items-center justify-center"
              >
                Order via Shopee
              </a>
            </div>
          </div>
          
          {/* Hero Image/Visual Placeholder */}
          <div className="md:w-5/12 mt-12 md:mt-0 relative hidden md:block">
            <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/20 transform rotate-3 hover:rotate-0 transition duration-500">
               {/* Use the first product image (Fullset) which is the main highlight */}
               <img 
                src={PRODUCTS[0].imageUrl} 
                alt="Kandang Ayam Fullset Modern" 
                className="rounded-lg shadow-2xl w-full object-cover aspect-[4/3]" 
               />
               <div className="absolute -bottom-6 -left-6 bg-brand-dark border border-gray-700 p-4 rounded-lg shadow-xl">
                 <p className="text-brand-orange font-bold text-2xl">1000+</p>
                 <p className="text-xs text-gray-400 uppercase tracking-widest">Unit Terjual</p>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Marketplace Partners Section */}
      <section className="py-12 bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm font-semibold text-gray-500 uppercase tracking-widest mb-8">
            Tersedia di Mitra Marketplace & Pengadaan Pemerintah
          </p>
          <div className="flex flex-wrap justify-center items-center gap-6 md:gap-10">
            {MARKETPLACES.map((mp, idx) => (
              <a 
                key={idx} 
                href={mp.url}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center px-6 py-3 rounded-xl bg-white border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1"
              >
                <div 
                  className="w-3 h-3 rounded-full mr-3 animate-pulse"
                  style={{ backgroundColor: mp.style.color }}
                ></div>
                <span 
                  className="font-bold text-lg md:text-xl"
                  style={{ color: mp.style.color }}
                >
                  {mp.name}
                </span>
                <ExternalLink size={14} className="ml-2 opacity-0 group-hover:opacity-100 transition-opacity text-gray-400" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Value Propositions */}
      <section className="py-20 bg-brand-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-brand-dark">Kenapa Memilih LAQUILA?</h2>
            <p className="mt-4 text-gray-600">Inovasi tiada henti berbasis feedback dari ribuan peternak Indonesia.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {FEATURES.map((feature, idx) => (
              <div key={idx} className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:border-brand-orange/50 transition duration-300">
                <div className="bg-brand-orange/10 w-14 h-14 rounded-lg flex items-center justify-center mb-6 text-brand-orange">
                  <feature.icon size={28} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-brand-dark mb-4">Produk Unggulan</h2>
              <p className="text-gray-600 max-w-xl">
                Koleksi terbaik kami untuk meningkatkan produktivitas ternak dan kenyamanan hewan peliharaan Anda.
              </p>
            </div>
            <Link to="/produk" className="text-brand-orange font-semibold flex items-center hover:underline mt-4 md:mt-0">
              Lihat Semua Katalog <ArrowRight size={16} className="ml-1" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-brand-dark relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-orange rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Siap Meningkatkan Hasil Ternak?</h2>
          <p className="text-gray-300 text-lg mb-8">
            Dapatkan konsultasi gratis mengenai spesifikasi kandang yang tepat untuk kebutuhan farm Anda. 
            Kami melayani pembelian satuan (retail) hingga partai besar (proyek).
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
             <Link
                to="/cara-pesan"
                className="bg-brand-orange hover:bg-orange-700 text-white px-8 py-3 rounded-md font-bold transition shadow-lg shadow-orange-900/50"
              >
                Pelajari Cara Pesan
              </Link>
             <Link
                to="/kontak"
                className="bg-white text-brand-dark hover:bg-gray-100 px-8 py-3 rounded-md font-bold transition"
              >
                Hubungi Kami
              </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;