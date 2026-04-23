import React from 'react';
import { IProduct } from '../type';

const ProductCard = ({ product }: { product: IProduct }) => {
  return (
    <div className="group bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
      {/* Image Container */}
      <div className="relative h-48 overflow-hidden bg-slate-100">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <span className="absolute top-2 left-2 bg-blue-600 text-white text-xs font-bold px-2 py-1 rounded">
          {product.brand}
        </span>
      </div>

      {/* Content */}
      <div className="p-4">
        <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">{product.category}</p>
        <h2 className="text-lg font-semibold text-slate-800 truncate mb-2">{product.name}</h2>
        
        {/* Rating */}
        <div className="flex items-center gap-1 mb-3">
          <span className="text-yellow-400 text-sm">★</span>
          <span className="text-sm font-medium text-slate-700">{product.rating}</span>
          <span className="text-xs text-slate-400">({product.reviews})</span>
        </div>

        {/* Pricing */}
        <div className="flex items-baseline gap-2 mb-4">
          <span className="text-xl font-bold text-slate-900">${product.discountPrice}</span>
          <span className="text-sm text-slate-400 line-through">${product.price}</span>
        </div>

        <button className="w-full bg-slate-900 hover:bg-slate-800 text-white py-2 rounded-lg font-medium transition-colors">
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;