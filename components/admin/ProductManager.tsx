
import React, { useState, useEffect } from 'react';
import { Product, Category, Condition } from '../../types';
import { getProducts, addProduct, updateProduct, deleteProduct } from '../../services/productService';
import { generateProductDescription } from '../../services/geminiService';

const ProductManager: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  // Form State
  const [formData, setFormData] = useState<Partial<Product>>({
    name: '',
    brand: '',
    category: 'Celulares',
    condition: 'Nuevo',
    price: 0,
    storage: '',
    description: '',
    warranty: '',
    physicalStatus: '10/10',
    functionalStatus: '10/10',
    batteryHealth: 100,
    stock: 1,
    images: ['https://picsum.photos/id/10/800/800'],
    isSold: false
  });

  useEffect(() => {
    setProducts(getProducts());
  }, []);

  const handleOpenForm = (product: Product | null = null) => {
    if (product) {
      setEditingProduct(product);
      setFormData(product);
    } else {
      setEditingProduct(null);
      setFormData({
        name: '',
        brand: '',
        category: 'Celulares',
        condition: 'Nuevo',
        price: 0,
        storage: '',
        description: '',
        warranty: '',
        physicalStatus: '10/10',
        functionalStatus: '10/10',
        batteryHealth: 100,
        stock: 1,
        images: ['https://picsum.photos/id/10/800/800'],
        isSold: false
      });
    }
    setIsFormOpen(true);
  };

  const handleSave = () => {
    if (editingProduct) {
      updateProduct({ ...editingProduct, ...formData } as Product);
    } else {
      const newProduct = {
        ...formData,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
        isFeatured: false,
      } as Product;
      addProduct(newProduct);
    }
    setProducts(getProducts());
    setIsFormOpen(false);
  };

  const handleDelete = (id: string) => {
    if (confirm('¿Estás seguro de eliminar este producto?')) {
      deleteProduct(id);
      setProducts(getProducts());
    }
  };

  const handleGenerateDescription = async () => {
    if (!formData.name || !formData.brand) {
      alert("Por favor ingresa nombre y marca primero.");
      return;
    }
    setIsGenerating(true);
    const desc = await generateProductDescription(
      formData.name || '', 
      formData.brand || '', 
      `Almacenamiento: ${formData.storage}, Garantía: ${formData.warranty}, Estado: ${formData.physicalStatus}`
    );
    if (desc) {
      setFormData({ ...formData, description: desc });
    }
    setIsGenerating(false);
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-black text-white">Inventario <span className="text-cyan-400">MediCell</span></h1>
          <p className="text-slate-400">Gestiona tus equipos nuevos y usados.</p>
        </div>
        <button 
          onClick={() => handleOpenForm()}
          className="px-6 py-3 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded-xl transition-all shadow-lg shadow-cyan-500/20"
        >
          + Nuevo Producto
        </button>
      </div>

      <div className="glass rounded-2xl border border-slate-800 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-900/50 border-b border-slate-800">
            <tr>
              <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Producto</th>
              <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Capacidad</th>
              <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Estado</th>
              <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Precio</th>
              <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-widest text-right">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {products.map(p => (
              <tr key={p.id} className="hover:bg-slate-800/30 transition-colors">
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <img src={p.images[0]} alt="" className="w-10 h-10 rounded-lg object-cover" />
                    <div>
                      <p className={`font-bold ${p.isSold ? 'text-slate-500 line-through' : 'text-white'}`}>{p.name}</p>
                      <p className="text-xs text-slate-500">{p.brand}</p>
                    </div>
                  </div>
                </td>
                <td className="p-4 text-slate-300">{p.storage || 'N/A'}</td>
                <td className="p-4">
                  {p.isSold ? (
                      <span className="px-2 py-1 text-[10px] font-bold rounded uppercase bg-red-500/10 text-red-500">Vendido</span>
                  ) : (
                    <span className={`px-2 py-1 text-[10px] font-bold rounded uppercase ${
                        p.condition === 'Nuevo' ? 'bg-cyan-500/10 text-cyan-400' : 'bg-emerald-500/10 text-emerald-400'
                    }`}>
                        {p.condition}
                    </span>
                  )}
                </td>
                <td className="p-4 font-bold text-white">${p.price}</td>
                <td className="p-4 text-right space-x-2">
                  <button 
                    onClick={() => handleOpenForm(p)}
                    className="p-2 text-cyan-400 hover:bg-cyan-500/10 rounded-lg"
                  >
                    ✏️
                  </button>
                  <button 
                    onClick={() => handleDelete(p.id)}
                    className="p-2 text-red-400 hover:bg-red-500/10 rounded-lg"
                  >
                    🗑️
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isFormOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsFormOpen(false)}></div>
          <div className="relative glass w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl border border-slate-700 p-8 shadow-2xl no-scrollbar">
            <h2 className="text-2xl font-black text-white mb-6">
              {editingProduct ? 'Editar Producto' : 'Agregar Nuevo Producto'}
            </h2>
            
            <div className="grid grid-cols-2 gap-6 mb-8">
              <div className="col-span-2 sm:col-span-1">
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Nombre del Modelo</label>
                <input 
                  type="text" 
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500"
                  placeholder="Ej. iPhone 15 Pro Max"
                />
              </div>
              <div className="col-span-2 sm:col-span-1">
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Marca</label>
                <input 
                  type="text" 
                  value={formData.brand}
                  onChange={e => setFormData({...formData, brand: e.target.value})}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500"
                  placeholder="Ej. Apple"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Estado</label>
                <select 
                  value={formData.condition}
                  onChange={e => setFormData({...formData, condition: e.target.value as Condition})}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500"
                >
                  <option value="Nuevo">Nuevo</option>
                  <option value="Usado - Como Nuevo">Usado - Como Nuevo</option>
                  <option value="Usado - Bueno">Usado - Bueno</option>
                  <option value="Usado - Regular">Usado - Regular</option>
                </select>
              </div>
              <div className="flex items-center gap-4">
                  <div className="flex-grow">
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Precio ($)</label>
                    <input 
                        type="number" 
                        value={formData.price}
                        onChange={e => setFormData({...formData, price: Number(e.target.value)})}
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                  <div className="flex flex-col items-center">
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Vendido</label>
                    <input 
                        type="checkbox" 
                        checked={formData.isSold}
                        onChange={e => setFormData({...formData, isSold: e.target.checked})}
                        className="w-6 h-6 rounded bg-slate-900 border-slate-800 text-cyan-500"
                    />
                  </div>
              </div>
              
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Físico (Ej: 10/10)</label>
                <input 
                  type="text" 
                  value={formData.physicalStatus}
                  onChange={e => setFormData({...formData, physicalStatus: e.target.value})}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Funcional (Ej: 10/10)</label>
                <input 
                  type="text" 
                  value={formData.functionalStatus}
                  onChange={e => setFormData({...formData, functionalStatus: e.target.value})}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Salud Batería (%)</label>
                <input 
                  type="number" 
                  value={formData.batteryHealth}
                  onChange={e => setFormData({...formData, batteryHealth: Number(e.target.value)})}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Almacenamiento</label>
                <input 
                  type="text" 
                  value={formData.storage}
                  onChange={e => setFormData({...formData, storage: e.target.value})}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500"
                  placeholder="Ej. 128GB"
                />
              </div>

              <div className="col-span-2">
                <div className="flex justify-between items-center mb-2">
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest">Descripción</label>
                  <button 
                    onClick={handleGenerateDescription}
                    disabled={isGenerating}
                    className="text-[10px] font-black uppercase text-cyan-500 hover:text-cyan-400 disabled:opacity-50"
                  >
                    {isGenerating ? 'Generando...' : '✨ Generar con IA'}
                  </button>
                </div>
                <textarea 
                  value={formData.description}
                  onChange={e => setFormData({...formData, description: e.target.value})}
                  rows={3}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500"
                />
              </div>
            </div>

            <div className="flex gap-4">
              <button 
                onClick={handleSave}
                className="flex-grow py-4 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded-xl transition-all shadow-lg shadow-cyan-500/20"
              >
                {editingProduct ? 'Actualizar Producto' : 'Crear Producto'}
              </button>
              <button 
                onClick={() => setIsFormOpen(false)}
                className="px-8 py-4 glass hover:bg-slate-800 text-slate-400 font-bold rounded-xl border border-slate-800"
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductManager;
