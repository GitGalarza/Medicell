
import React from 'react';
import { Product } from '../types';
import { WHATSAPP_NUMBER } from '../constants';

interface ProductModalProps {
  product: Product;
  onClose: () => void;
}

const ProductModal: React.FC<ProductModalProps> = ({ product, onClose }) => {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=Hola MediCell, me interesa el ${product.name} de $${product.price}. ¿Sigue disponible?`;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={onClose}></div>
      <div className="relative glass w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl border border-slate-700 flex flex-col md:flex-row shadow-2xl no-scrollbar">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full glass flex items-center justify-center text-white hover:bg-slate-800"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Gallery */}
        <div className="w-full md:w-1/2 h-80 md:h-auto bg-slate-900 relative">
          <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
          {product.isSold && (
              <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                  <span className="text-3xl font-black text-white uppercase tracking-widest border-4 border-white px-6 py-2 rotate-[-15deg]">
                      ❌ VENDIDO ❌
                  </span>
              </div>
          )}
        </div>

        {/* Content */}
        <div className="w-full md:w-1/2 p-8 flex flex-col">
          <div className="mb-6">
            <div className="flex gap-2 mb-2">
                <span className={`inline-block px-2 py-1 rounded text-[10px] font-black uppercase tracking-wider ${
                product.condition === 'Nuevo' ? 'bg-cyan-600' : 'bg-emerald-600'
                }`}>
                {product.condition}
                </span>
                {product.isSold && (
                    <span className="inline-block px-2 py-1 rounded text-[10px] font-black uppercase tracking-wider bg-red-600">
                        Agotado
                    </span>
                )}
            </div>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">{product.brand}</p>
            <h2 className="text-3xl font-black text-white">{product.name}</h2>
            <div className="flex items-baseline gap-3 mt-2">
              <span className="text-3xl font-black text-cyan-400">${product.price}</span>
              {product.originalPrice && (
                <span className="text-lg text-slate-500 line-through">${product.originalPrice}</span>
              )}
            </div>
          </div>

          <div className="space-y-4 mb-8">
            <div className="flex flex-wrap gap-2">
                {product.batteryHealth && (
                    <span className="px-3 py-1 bg-slate-800 rounded-full text-xs font-bold text-emerald-400 border border-emerald-500/20">
                        ✅ Batería {product.batteryHealth}%
                    </span>
                )}
                {product.physicalStatus && (
                    <span className="px-3 py-1 bg-slate-800 rounded-full text-xs font-bold text-emerald-400 border border-emerald-500/20">
                        ✅ Estado Físico {product.physicalStatus}
                    </span>
                )}
                {product.functionalStatus && (
                    <span className="px-3 py-1 bg-slate-800 rounded-full text-xs font-bold text-emerald-400 border border-emerald-500/20">
                        ✅ Estado Funcional {product.functionalStatus}
                    </span>
                )}
            </div>

            <p className="text-slate-400 leading-relaxed">{product.description}</p>
            
            <div className="grid grid-cols-2 gap-4">
              {product.storage && (
                <div className="p-3 bg-slate-900/50 rounded-xl border border-slate-800">
                  <p className="text-[10px] text-slate-500 uppercase font-bold">Capacidad</p>
                  <p className="text-sm font-bold text-white">{product.storage}</p>
                </div>
              )}
              <div className="p-3 bg-slate-900/50 rounded-xl border border-slate-800">
                <p className="text-[10px] text-slate-500 uppercase font-bold">Garantía</p>
                <p className="text-sm font-bold text-white">{product.warranty}</p>
              </div>
            </div>
          </div>

          <div className="mt-auto space-y-3">
            {!product.isSold ? (
                <a 
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 w-full py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-black rounded-xl transition-all shadow-lg shadow-emerald-500/20"
                >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.067 2.877 1.215 3.076.149.198 2.095 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
                Preguntar por WhatsApp
                </a>
            ) : (
                <button 
                disabled
                className="w-full py-4 bg-slate-800 text-slate-500 font-black rounded-xl cursor-not-allowed uppercase tracking-widest border border-slate-700"
                >
                Producto Agotado
                </button>
            )}
            <button className="w-full py-3 text-slate-400 text-sm font-bold hover:text-white transition-colors">
              Compartir en Instagram
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;
