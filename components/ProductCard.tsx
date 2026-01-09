
import React from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onClick: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onClick }) => {
  return (
    <div 
      className="group relative flex flex-col glass rounded-2xl border border-slate-800 overflow-hidden transition-all duration-300 hover:border-cyan-500/50 hover:shadow-2xl hover:shadow-cyan-500/10 cursor-pointer"
      onClick={() => onClick(product)}
    >
      <div className="relative aspect-square overflow-hidden bg-slate-900">
        <img 
          src={product.images[0]} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        
        {/* Overlay for Sold items */}
        {product.isSold && (
            <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] flex items-center justify-center">
                <span className="px-4 py-2 bg-red-600/90 text-white text-sm font-black uppercase tracking-[0.2em] rounded-lg shadow-lg rotate-[-10deg] border-2 border-white/20">
                    ❌ VENDIDO ❌
                </span>
            </div>
        )}

        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {!product.isSold && (
              product.condition === 'Nuevo' ? (
                <span className="px-2 py-1 bg-cyan-600 text-white text-[10px] font-black uppercase tracking-wider rounded">Nuevo</span>
              ) : (
                <span className="px-2 py-1 bg-emerald-600 text-white text-[10px] font-black uppercase tracking-wider rounded">Usado</span>
              )
          )}
        </div>
        
        {product.batteryHealth && !product.isSold && (
            <div className="absolute bottom-3 left-3">
                <span className="px-2 py-1 bg-black/60 backdrop-blur-md text-cyan-400 text-[9px] font-bold rounded border border-cyan-500/30">
                   🔋 {product.batteryHealth}%
                </span>
            </div>
        )}
      </div>

      <div className="p-5 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-1">
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{product.brand}</p>
            {product.physicalStatus && (
                <span className="text-[9px] font-bold text-emerald-400">Físico: {product.physicalStatus}</span>
            )}
        </div>
        <h3 className="text-lg font-bold text-white mb-1 group-hover:text-cyan-400 transition-colors line-clamp-1">{product.name}</h3>
        {product.storage && <p className="text-xs text-slate-400 mb-3">{product.storage}</p>}
        
        <div className="mt-auto flex items-end justify-between">
          <div>
            {product.originalPrice && (
              <p className="text-xs text-slate-500 line-through">${product.originalPrice}</p>
            )}
            <p className={`text-xl font-black ${product.isSold ? 'text-slate-500' : 'text-white'}`}>
                ${product.price}
            </p>
          </div>
          <button className={`p-2 rounded-lg transition-colors ${product.isSold ? 'bg-slate-800 opacity-50' : 'bg-slate-800 group-hover:bg-cyan-600'}`}>
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
