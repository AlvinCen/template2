import React from 'react';
import { COMPANY_INFO, MARKETPLACES } from '../constants';
import { ShoppingCart, MessageCircle, FileText, CheckCircle } from 'lucide-react';

const ContactPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-brand-dark text-white py-12">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">Cara Pesan & Kontak</h1>
          <p className="text-gray-300">
            Kemudahan bertransaksi melalui platform e-commerce terpercaya atau konsultasi langsung untuk proyek besar.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-12">
          
          {/* How to Order */}
          <div className="bg-white p-8 rounded-xl shadow-sm">
            <h2 className="text-2xl font-bold text-brand-dark mb-8 flex items-center">
              <ShoppingCart className="mr-3 text-brand-orange" />
              Cara Pemesanan via Shopee
            </h2>
            
            <ol className="relative border-l border-gray-200 ml-3 space-y-10">
              <li className="mb-10 ml-6">
                <span className="absolute flex items-center justify-center w-8 h-8 bg-brand-orange rounded-full -left-4 ring-4 ring-white text-white font-bold text-sm">
                  1
                </span>
                <h3 className="font-bold text-lg text-gray-900 mb-1">Pilih Produk</h3>
                <p className="text-sm text-gray-600">
                  Buka toko <strong>Laquila Store</strong> di Shopee. Pilih kategori produk yang Anda butuhkan (Ayam, Puyuh, atau lainnya).
                </p>
              </li>
              <li className="mb-10 ml-6">
                <span className="absolute flex items-center justify-center w-8 h-8 bg-brand-orange rounded-full -left-4 ring-4 ring-white text-white font-bold text-sm">
                  2
                </span>
                <h3 className="font-bold text-lg text-gray-900 mb-1">Cek Varian & Spesifikasi</h3>
                <p className="text-sm text-gray-600">
                  Perhatikan deskripsi produk. Pilih varian kapasitas atau ukuran yang sesuai. Baca detail material (Galvanis/Coating).
                </p>
              </li>
              <li className="mb-10 ml-6">
                <span className="absolute flex items-center justify-center w-8 h-8 bg-brand-orange rounded-full -left-4 ring-4 ring-white text-white font-bold text-sm">
                  3
                </span>
                <h3 className="font-bold text-lg text-gray-900 mb-1">Checkout & Pengiriman</h3>
                <p className="text-sm text-gray-600">
                  Lakukan pembayaran via Shopee untuk keamanan transaksi (Garansi Shopee). Produk akan dikirim dalam kondisi knock-down (belum dirakit) untuk menghemat ongkir.
                </p>
              </li>
              <li className="ml-6">
                <span className="absolute flex items-center justify-center w-8 h-8 bg-brand-orange rounded-full -left-4 ring-4 ring-white text-white font-bold text-sm">
                  4
                </span>
                <h3 className="font-bold text-lg text-gray-900 mb-1">Rakit dengan Panduan</h3>
                <p className="text-sm text-gray-600">
                  Setelah barang sampai, scan QR code atau buka channel YouTube kami untuk melihat video tutorial perakitan yang mudah diikuti.
                </p>
              </li>
            </ol>

            <div className="mt-8 pt-6 border-t border-gray-100">
              <a 
                href={COMPANY_INFO.shopeeUrl}
                target="_blank"
                rel="noreferrer"
                className="block w-full bg-orange-600 text-white text-center py-3 rounded-md font-bold hover:bg-orange-700 transition"
              >
                Buka Toko Shopee Sekarang
              </a>
            </div>
          </div>

          {/* Contact / Consultation */}
          <div className="space-y-8">
            <div className="bg-white p-8 rounded-xl shadow-sm border-l-4 border-brand-dark">
              <h2 className="text-2xl font-bold text-brand-dark mb-4 flex items-center">
                <MessageCircle className="mr-3 text-brand-dark" />
                Konsultasi Project
              </h2>
              <p className="text-gray-600 mb-6">
                Butuh spesifikasi khusus untuk kandang ayam kapasitas ribuan ekor? Atau ingin pengadaan untuk instansi (B2G/B2B)?
              </p>
              <p className="text-sm text-gray-500 mb-4">
                Kami melayani pengadaan via <strong>LKPP, SIPLah, dan eCatalogue</strong>.
              </p>
              
              <div className="space-y-4">
                 <button className="flex items-center w-full justify-center px-4 py-3 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
                   <MessageCircle size={18} className="mr-2 text-green-600" />
                   Chat WhatsApp Admin
                 </button>
                 <div className="flex justify-center gap-4 text-gray-400">
                    {/* Placeholder Social Icons */}
                    <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
                    <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
                    <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
                 </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm">
              <h2 className="text-xl font-bold text-brand-dark mb-4 flex items-center">
                <FileText className="mr-3 text-gray-500" />
                Marketplace Partners
              </h2>
              <div className="grid grid-cols-2 gap-4">
                {MARKETPLACES.map((mp, idx) => (
                  <a 
                    key={idx}
                    href={mp.url}
                    className="flex items-center p-3 rounded border border-gray-100 hover:border-brand-orange hover:bg-orange-50 transition text-sm font-medium text-gray-700"
                  >
                    <CheckCircle size={14} className="mr-2 text-brand-orange" />
                    {mp.name}
                  </a>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ContactPage;