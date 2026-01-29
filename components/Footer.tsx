import React from 'react';
import { COMPANY_INFO, MARKETPLACES } from '../constants';
import { MapPin, Mail, Phone, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-dark text-gray-300 pt-12 pb-6 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Info */}
          <div className="col-span-1 md:col-span-1">
            <h3 className="text-2xl font-bold text-white mb-4">LAQUILA</h3>
            <p className="text-sm leading-relaxed mb-4 text-gray-400">
              {COMPANY_INFO.tagline}
            </p>
            <p className="text-xs text-gray-500">
              © {new Date().getFullYear()} CV LAQUILA INDONESIA. <br/>All rights reserved.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Menu</h4>
            <ul className="space-y-2">
              <li><Link to="/produk" className="hover:text-brand-orange transition">Produk Kami</Link></li>
              <li><Link to="/tentang" className="hover:text-brand-orange transition">Tentang Perusahaan</Link></li>
              <li><Link to="/cara-pesan" className="hover:text-brand-orange transition">Cara Pemesanan</Link></li>
              <li><Link to="/kontak" className="hover:text-brand-orange transition">Hubungi Kami</Link></li>
            </ul>
          </div>

          {/* Marketplaces */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Mitra Marketplace</h4>
            <ul className="space-y-2">
              {MARKETPLACES.slice(0, 5).map((mp, idx) => (
                <li key={idx}>
                  <a href={mp.url} className="flex items-center hover:text-brand-orange transition group">
                    <ExternalLink size={14} className="mr-2 opacity-50 group-hover:opacity-100" />
                    {mp.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Kontak</h4>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin size={20} className="mr-3 text-brand-orange mt-1 flex-shrink-0" />
                <span className="text-sm">Workshop: {COMPANY_INFO.location}</span>
              </li>
              <li className="flex items-center">
                <Phone size={20} className="mr-3 text-brand-orange flex-shrink-0" />
                <span className="text-sm">+62 8XX-XXXX-XXXX</span>
              </li>
              <li className="flex items-center">
                <Mail size={20} className="mr-3 text-brand-orange flex-shrink-0" />
                <span className="text-sm">admin@laquila.id (Placeholder)</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;