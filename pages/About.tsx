import React from 'react';
import { COMPANY_INFO, HISTORY, STRATEGIES } from '../constants';
import { Target, Users, TrendingUp } from 'lucide-react';

const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-brand-dark text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-5xl font-bold mb-6">Tentang Kami</h1>
          <p className="text-lg text-gray-300">
            Perjalanan transformasi dari peternak puyuh menjadi inovator fabrikasi kandang modern di Indonesia.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* CEO Message / Vision */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-24">
           <div>
             <h2 className="text-3xl font-bold text-brand-dark mb-6">Visi & Misi</h2>
             <div className="space-y-6">
                <div className="flex items-start">
                   <div className="bg-brand-orange/10 p-3 rounded-lg mr-4 text-brand-orange">
                      <Target size={24} />
                   </div>
                   <div>
                     <h3 className="font-bold text-lg mb-2">Tumbuh Bersama</h3>
                     <p className="text-gray-600">Berkomitmen untuk tumbuh bersama peternak dan pecinta hewan di seluruh Indonesia melalui penyediaan infrastruktur yang layak.</p>
                   </div>
                </div>
                <div className="flex items-start">
                   <div className="bg-brand-orange/10 p-3 rounded-lg mr-4 text-brand-orange">
                      <TrendingUp size={24} />
                   </div>
                   <div>
                     <h3 className="font-bold text-lg mb-2">Inovasi Berkelanjutan</h3>
                     <p className="text-gray-600">Melakukan riset dan analisa feedback pelanggan secara terus menerus untuk menyempurnakan kualitas dan fungsionalitas produk.</p>
                   </div>
                </div>
                <div className="flex items-start">
                   <div className="bg-brand-orange/10 p-3 rounded-lg mr-4 text-brand-orange">
                      <Users size={24} />
                   </div>
                   <div>
                     <h3 className="font-bold text-lg mb-2">Edukasi & Komunitas</h3>
                     <p className="text-gray-600">Tidak hanya menjual produk, tetapi membangun komunitas melalui digital marketing dan konten edukasi.</p>
                   </div>
                </div>
             </div>
           </div>
           <div className="bg-brand-light p-8 rounded-2xl border border-gray-200">
              <blockquote className="italic text-gray-700 text-lg mb-6 leading-relaxed">
                "Kami memulai dari kandang puyuh sederhana. Pengalaman langsung sebagai peternak mengajarkan kami bahwa kandang bukan sekadar besi dirakit, tapi rumah yang menentukan produktivitas. Kami paham apa yang hewan Anda butuhkan karena kami pernah merasakannya."
              </blockquote>
              <div className="flex items-center">
                 <div className="w-12 h-12 bg-gray-300 rounded-full mr-4 overflow-hidden">
                    <img src="https://picsum.photos/id/1005/100/100" alt="CEO" className="w-full h-full object-cover" />
                 </div>
                 <div>
                    <p className="font-bold text-brand-dark">{COMPANY_INFO.ceo}</p>
                    <p className="text-sm text-gray-500">CEO, CV LAQUILA INDONESIA</p>
                 </div>
              </div>
           </div>
        </div>

        {/* Brand Strategy (Fighter Brand) */}
        <div className="mb-24">
           <h2 className="text-3xl font-bold text-center text-brand-dark mb-12">Brand Strategy</h2>
           <div className="grid md:grid-cols-3 gap-8">
              {STRATEGIES.map((strategy, idx) => (
                <div key={idx} className="bg-white p-6 rounded-xl shadow-lg border-t-4 border-brand-orange hover:-translate-y-2 transition duration-300">
                   <h3 className="text-xl font-bold text-brand-dark mb-2">{strategy.name}</h3>
                   <span className="inline-block bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded mb-4 font-semibold uppercase tracking-wider">{strategy.role}</span>
                   <p className="text-gray-600 text-sm leading-relaxed">{strategy.description}</p>
                </div>
              ))}
           </div>
        </div>

        {/* Timeline */}
        <div>
          <h2 className="text-3xl font-bold text-center text-brand-dark mb-12">Sejarah Perjalanan</h2>
          <div className="relative border-l-4 border-brand-orange/30 ml-4 md:ml-auto md:mr-auto md:w-2/3 space-y-12 pl-8 pb-4">
             {HISTORY.map((event, idx) => (
               <div key={idx} className="relative">
                 <span className="absolute -left-[42px] top-0 bg-brand-orange text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ring-4 ring-white">
                   {idx + 1}
                 </span>
                 <div className="bg-gray-50 p-6 rounded-lg border border-gray-100 shadow-sm">
                    <span className="text-brand-orange font-bold text-xl block mb-2">{event.year}</span>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{event.title}</h3>
                    <p className="text-gray-600">{event.description}</p>
                 </div>
               </div>
             ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default AboutPage;