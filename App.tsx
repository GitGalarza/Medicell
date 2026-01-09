
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import ProductModal from './components/ProductModal';
import AdminSidebar from './components/admin/AdminSidebar';
import ProductManager from './components/admin/ProductManager';
import { Product } from './types';
import { getProducts } from './services/productService';
import { STORE_NAME, WHATSAPP_NUMBER, STORE_LOCATION } from './constants';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [isAdmin, setIsAdmin] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeAdminTab, setActiveAdminTab] = useState('inventory');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    setProducts(getProducts());
  }, [currentPage]);

  const handleLogout = () => {
    setIsAdmin(false);
    setCurrentPage('home');
  };

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.brand.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const renderContent = () => {
    if (currentPage === 'admin') {
      if (!isAdmin) {
        return (
          <div className="min-h-screen flex items-center justify-center p-4">
            <div className="glass max-w-md w-full p-10 rounded-3xl border border-slate-800 shadow-2xl">
              <h2 className="text-3xl font-black text-white text-center mb-8 uppercase tracking-tighter italic">ADMIN <span className="text-cyan-400">MEDICELL</span></h2>
              <p className="text-slate-400 text-center mb-8">Acceso restringido para personal autorizado.</p>
              <div className="space-y-4">
                <input type="text" placeholder="Usuario" className="w-full bg-slate-900 border border-slate-800 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-cyan-500" />
                <input type="password" placeholder="Contraseña" className="w-full bg-slate-900 border border-slate-800 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-cyan-500" />
                <button 
                  onClick={() => setIsAdmin(true)}
                  className="w-full py-4 bg-cyan-600 hover:bg-cyan-500 text-white font-black rounded-xl transition-all shadow-lg shadow-cyan-500/20"
                >
                  Iniciar Gestión
                </button>
              </div>
            </div>
          </div>
        );
      }
      return (
        <div className="flex h-screen overflow-hidden">
          <AdminSidebar activeTab={activeAdminTab} setActiveTab={setActiveAdminTab} onLogout={handleLogout} />
          <div className="flex-grow overflow-y-auto bg-slate-950">
            {activeAdminTab === 'inventory' && <ProductManager />}
            {activeAdminTab === 'stats' && (
              <div className="p-10 flex items-center justify-center h-full text-slate-500 italic">
                Módulo de estadísticas en desarrollo...
              </div>
            )}
          </div>
        </div>
      );
    }

    if (currentPage === 'catalog') {
      return (
        <div className="pt-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pb-20">
          <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
            <div>
              <h1 className="text-5xl font-black text-white tracking-tighter uppercase mb-4">EQUIPOS <span className="text-cyan-400">DISPONIBLES</span></h1>
              <p className="text-slate-400">Explora nuestro inventario en Loja.</p>
            </div>
            <div className="w-full md:w-96 relative">
              <input 
                type="text" 
                placeholder="Buscar modelo, marca..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-12 py-4 text-white focus:outline-none focus:border-cyan-500"
              />
              <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredProducts.map(p => (
              <ProductCard key={p.id} product={p} onClick={setSelectedProduct} />
            ))}
          </div>
        </div>
      );
    }

    // Home Page
    return (
      <main>
        <Hero onNavigate={setCurrentPage} />
        
        <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-10">
            <h2 className="text-3xl font-black text-white tracking-tighter uppercase">Equipos <span className="text-cyan-400">Destacados</span></h2>
            <button 
              onClick={() => setCurrentPage('catalog')}
              className="text-cyan-500 font-bold hover:text-cyan-400 transition-colors flex items-center gap-2"
            >
              Ver Catálogo Completo 
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.filter(p => p.isFeatured).map(p => (
              <ProductCard key={p.id} product={p} onClick={setSelectedProduct} />
            ))}
          </div>
        </section>

        {/* Contact/WhatsApp Section */}
        <section className="py-24 max-w-4xl mx-auto px-4 text-center">
          <div className="glass p-12 rounded-[40px] border border-cyan-500/30 relative overflow-hidden">
             {/* Decorative blob */}
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-cyan-600/20 blur-[80px] rounded-full"></div>
            
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6 uppercase tracking-tighter">¿QUIERES VENDER TU EQUIPO?</h2>
            <p className="text-slate-400 mb-10 text-lg">Compramos equipos usados en excelente estado. Escríbenos para una valoración rápida y segura.</p>
            <a 
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              className="inline-flex items-center gap-3 px-10 py-5 bg-emerald-600 hover:bg-emerald-500 text-white font-black rounded-2xl transition-all shadow-xl shadow-emerald-500/20 text-xl transform hover:scale-105"
            >
              Consultar Tasación
            </a>
          </div>
        </section>
      </main>
    );
  };

  return (
    <div className="min-h-screen">
      {currentPage !== 'admin' && (
        <Navbar onNavigate={setCurrentPage} currentPage={currentPage} isAdmin={isAdmin} />
      )}
      
      {renderContent()}

      {selectedProduct && (
        <ProductModal 
          product={selectedProduct} 
          onClose={() => setSelectedProduct(null)} 
        />
      )}

      {currentPage !== 'admin' && (
        <footer className="bg-slate-950 border-t border-slate-800 pt-20 pb-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
              <div className="col-span-1 md:col-span-2">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-cyan-600 rounded-lg flex items-center justify-center font-bold text-xl italic shadow-lg shadow-cyan-500/20">M</div>
                  <span className="text-2xl font-black tracking-tighter text-white uppercase">{STORE_NAME} <span className="text-cyan-400">LOJA</span></span>
                </div>
                <p className="text-slate-500 text-sm leading-relaxed max-w-md">
                  {STORE_LOCATION}
                </p>
                <div className="mt-6 flex items-center gap-2 text-cyan-400 font-bold">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span>Loja, Ecuador</span>
                </div>
              </div>
              <div>
                <h4 className="text-white font-bold mb-6">Horarios</h4>
                <ul className="space-y-4 text-slate-500 text-sm">
                  <li>Lunes - Viernes: 9am - 7pm</li>
                  <li>Sábados: 10am - 4pm</li>
                  <li>Envíos a todo el país 🇪🇨</li>
                </ul>
              </div>
              <div>
                <h4 className="text-white font-bold mb-6">Redes</h4>
                <div className="flex gap-4">
                  <a href="https://www.instagram.com/medicell_loja/" target="_blank" className="w-10 h-10 glass flex items-center justify-center rounded-lg hover:border-cyan-500 transition-colors text-cyan-400">
                    IG
                  </a>
                  <a href="https://www.facebook.com/100184355006727" target="_blank" className="w-10 h-10 glass flex items-center justify-center rounded-lg hover:border-cyan-500 transition-colors text-cyan-400">
                    FB
                  </a>
                </div>
              </div>
            </div>
            <div className="border-t border-slate-900 pt-10 flex flex-col md:row justify-between items-center gap-4">
              <p className="text-slate-600 text-xs">© {new Date().getFullYear()} {STORE_NAME} - Tecnología de Confianza.</p>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
};

export default App;
