
import React from 'react';
import { Brand, Material } from '../types';

interface FiltersProps {
  selectedBrand: Brand | 'All';
  setSelectedBrand: (brand: Brand | 'All') => void;
  selectedMaterial: Material | 'All';
  setSelectedMaterial: (material: Material | 'All') => void;
}

export const Filters: React.FC<FiltersProps> = ({
  selectedBrand,
  setSelectedBrand,
  selectedMaterial,
  setSelectedMaterial
}) => {
  const brands: (Brand | 'All')[] = ['All', 'Apple', 'Samsung', 'Google'];
  const materials: (Material | 'All')[] = ['All', 'Silicone', 'Leather', 'Hard Case'];

  return (
    <div className="sticky top-20 bg-white p-6 rounded-2xl border border-gray-100 space-y-8 shadow-sm h-fit">
      <div>
        <h4 className="text-sm font-bold text-slate-900 mb-4 uppercase tracking-widest">Brand</h4>
        <div className="flex flex-wrap gap-2 md:flex-col">
          {brands.map(brand => (
            <button
              key={brand}
              onClick={() => setSelectedBrand(brand)}
              className={`px-4 py-2 rounded-lg text-sm text-left transition-all ${
                selectedBrand === brand 
                  ? 'bg-blue-600 text-white font-medium shadow-md' 
                  : 'bg-gray-50 text-slate-600 hover:bg-gray-100'
              }`}
            >
              {brand}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h4 className="text-sm font-bold text-slate-900 mb-4 uppercase tracking-widest">Material</h4>
        <div className="flex flex-wrap gap-2 md:flex-col">
          {materials.map(material => (
            <button
              key={material}
              onClick={() => setSelectedMaterial(material)}
              className={`px-4 py-2 rounded-lg text-sm text-left transition-all ${
                selectedMaterial === material 
                  ? 'bg-blue-600 text-white font-medium shadow-md' 
                  : 'bg-gray-50 text-slate-600 hover:bg-gray-100'
              }`}
            >
              {material}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
