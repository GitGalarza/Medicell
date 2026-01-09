
import React from 'react';

interface HeroProps {
  onNavigate: (page: string) => void;
}

const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  return (
    <div className="relative pt-32 pb-20 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none">
        <div className="absolute top-20 right-0 w-96 h-96 bg-blue-600/10 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-20 left-0 w-96 h-96 bg-emerald-600/10 blur-[120px] rounded-full"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-widest mb-8">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
          </span>
          Nueva Serie iPhone 15 Disponible
        </div>

        <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-white mb-6 leading-none">
          EL FUTURO EN <br />
          <span className="text-gradient">TU PALMA</span>
        </h1>

        <p className="max-w-2xl mx-auto text-lg text-slate-400 mb-10 font-medium">
          MediCell: Expertos en tecnología móvil en Loja. Compra y venta de celulares nuevos y usados certificados con garantía total.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button 
            onClick={() => onNavigate('catalog')}
            className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl transition-all shadow-xl shadow-blue-500/20 transform hover:-translate-y-1 active:translate-y-0"
          >
            Explorar Catálogo
          </button>
          <button 
            onClick={() => onNavigate('catalog')}
            className="px-8 py-4 glass hover:bg-slate-800 text-white font-bold rounded-xl transition-all border border-slate-700 transform hover:-translate-y-1"
          >
            Ver Ofertas Usados
          </button>
        </div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {[
            { title: 'Nuevos Sellados', desc: 'Equipos de fábrica con garantía global.', icon: 'M' },
            { title: 'Usados Certificados', desc: 'Revisados exhaustivamente por nuestros técnicos.', icon: 'U' },
            { title: 'Accesorios Originales', desc: 'Cargadores, micas y estuches de alta calidad.', icon: 'A' },
          ].map((item, i) => (
            <div key={i} className="p-6 glass rounded-2xl border border-slate-800 text-left hover:border-blue-500/50 transition-colors">
              <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400 font-bold mb-4">{item.icon}</div>
              <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
              <p className="text-sm text-slate-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Hero;
