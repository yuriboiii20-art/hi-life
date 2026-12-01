import React, { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, RotateCcw } from 'lucide-react';
import { CATALOG_PRODUCTS } from '../data/catalogProducts';
import { EXCEL_SIZE_CHART } from '../data/sizePriceList';
import CustomDropdown from '../components/CustomDropdown';

export default function Products() {
  const [searchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';

  const [selectedBrand, setSelectedBrand] = useState('all');
  const [selectedSize, setSelectedSize] = useState('all');
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [sortBy, setSortBy] = useState('featured');

  // Extract unique brands and sizes from catalogue
  const uniqueBrands = useMemo(() => {
    const brands = [...new Set(CATALOG_PRODUCTS.map((p) => p.brand))];
    return brands.sort();
  }, []);

  const uniqueSizes = useMemo(() => {
    return [...new Set(CATALOG_PRODUCTS.map((p) => p.size).filter(Boolean))];
  }, []);

  // Filter & sort products
  const filteredProducts = useMemo(() => {
    return CATALOG_PRODUCTS.filter((prod) => {
      if (selectedBrand !== 'all' && prod.brand !== selectedBrand) {
        return false;
      }
      if (selectedSize !== 'all' && prod.size !== selectedSize) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesName = prod.name.toLowerCase().includes(q);
        const matchesBrand = prod.brand.toLowerCase().includes(q);
        const matchesModel = prod.model.toLowerCase().includes(q);
        const matchesSize = (prod.size || '').toLowerCase().includes(q);
        if (!matchesName && !matchesBrand && !matchesModel && !matchesSize) {
          return false;
        }
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0;
    });
  }, [selectedBrand, selectedSize, searchQuery, sortBy]);

  return (
    <div className="bg-white text-stone-900 font-sans select-none min-h-screen py-10 sm:py-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-14">
        
        {/* Main Title */}
        <div className="mb-8 sm:mb-12">
          <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.25em] text-orange-600 block mb-2">
            TAILORED COLLECTION
          </span>
          <h1 className="font-editorial text-4xl sm:text-6xl lg:text-7xl font-normal text-stone-950 tracking-tight">
            Products
          </h1>
          <p className="text-xs sm:text-sm text-stone-600 mt-2 font-normal">
            Custom-measured car and vehicle covers engineered for Indian weather conditions.
          </p>
        </div>

        {/* Filter and Sorting Header Bar */}
        <div className="py-4 border-y border-orange-100 mb-8 sm:mb-10 flex flex-wrap items-center justify-between gap-4 text-xs">
          
          {/* Left: Filters */}
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 flex-1">
            {/* Brand Filter */}
            <div className="w-36 sm:w-44">
              <CustomDropdown
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.value || e.target.value)}
                size="compact"
                options={[
                  { value: 'all', label: 'All Brands' },
                  ...uniqueBrands.map((b) => ({ value: b, label: b }))
                ]}
                placeholder="Brand"
                title="Filter by Brand"
              />
            </div>

            {/* Size Filter */}
            <div className="w-32 sm:w-36">
              <CustomDropdown
                value={selectedSize}
                onChange={(e) => setSelectedSize(e.value || e.target.value)}
                size="compact"
                options={[
                  { value: 'all', label: 'All Sizes' },
                  ...uniqueSizes.map((s) => ({ value: s, label: `Size ${s}` }))
                ]}
                placeholder="Size"
                title="Filter by Size"
              />
            </div>

            {/* Quick Search */}
            <div className="relative w-full sm:w-72">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search vehicle model or size (e.g. Creta, H-6)..."
                className="w-full bg-stone-50 px-3.5 py-2 text-xs rounded-xl border border-stone-200 text-stone-900 focus:outline-none focus:ring-1 focus:ring-orange-500 focus:border-orange-500 font-medium"
              />
            </div>

            {(selectedBrand !== 'all' || selectedSize !== 'all' || searchQuery) && (
              <button
                type="button"
                onClick={() => {
                  setSelectedBrand('all');
                  setSelectedSize('all');
                  setSearchQuery('');
                }}
                className="inline-flex items-center gap-1 text-[11px] text-orange-600 hover:text-orange-700 underline ml-1 cursor-pointer font-medium"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset</span>
              </button>
            )}
          </div>

          {/* Right: Item Count & Sort Selector */}
          <div className="flex items-center gap-3 shrink-0 ml-auto">
            <span className="text-stone-500 font-medium">
              {filteredProducts.length} items
            </span>

            <div className="flex items-center gap-1.5">
              <span className="text-stone-500">Sort:</span>
              <div className="w-36">
                <CustomDropdown
                  value={sortBy}
                  onChange={(e) => setSortBy(e.value || e.target.value)}
                  size="compact"
                  options={[
                    { value: 'featured', label: 'Featured' },
                    { value: 'price-low', label: 'Price: Low to High' },
                    { value: 'price-high', label: 'Price: High to Low' },
                    { value: 'rating', label: 'Highest Rated' }
                  ]}
                  title="Sort Products"
                />
              </div>
            </div>
          </div>

        </div>

        {/* 4-Column Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="py-24 text-center space-y-3">
            <h3 className="font-editorial text-2xl text-stone-900">No matching covers found</h3>
            <p className="text-xs text-stone-500 max-w-sm mx-auto">
              Try searching for a different car make or model, or reset the filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedBrand('all');
                setSelectedSize('all');
                setSearchQuery('');
              }}
              className="mt-3 px-5 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white text-xs font-bold shadow-md shadow-orange-600/30 cursor-pointer"
            >
              Show All Covers
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {filteredProducts.map((prod) => (
              <Link
                key={prod.id}
                to={`/products/${prod.slug}`}
                className="group flex flex-col justify-between bg-white rounded-2xl p-2 sm:p-2.5 border border-transparent hover:border-orange-200 hover:shadow-lg transition-all"
              >
                {/* Product Card Image */}
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-stone-50 border border-stone-200/90 shadow-2xs group-hover:shadow-md transition-shadow">
                  <img
                    src={prod.image}
                    alt={prod.name}
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />

                  {prod.size && (
                    <div className="absolute top-2.5 right-2.5 sm:top-3 sm:right-3">
                      <span className="px-2.5 py-0.5 rounded-full bg-stone-950/90 text-white text-[10px] sm:text-xs font-bold uppercase tracking-wider shadow-sm">
                        {prod.size}
                      </span>
                    </div>
                  )}
                </div>

                {/* Product Info */}
                <div className="pt-3 pb-2 space-y-1">
                  <h3 className="text-xs sm:text-sm font-semibold text-stone-900 group-hover:text-orange-600 transition-colors line-clamp-2">
                    {prod.name}
                  </h3>

                  <div className="flex items-baseline justify-between gap-2 pt-0.5">
                    <span className="font-editorial text-base sm:text-lg font-bold text-stone-950">
                      ₹{prod.price.toLocaleString('en-IN')}
                    </span>
                    <span className="text-[11px] font-semibold text-orange-700">
                      Size {prod.size}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* Official Size & Price Chart */}
        <div className="mt-16 pt-12 border-t border-orange-100">
          <div className="mb-6">
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.25em] text-orange-600 block mb-1">
              OFFICIAL RATE CARD
            </span>
            <h2 className="font-editorial text-2xl sm:text-4xl font-normal text-stone-950 tracking-tight">
              Car Cover Size &amp; Price List
            </h2>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-stone-200 shadow-xs bg-white">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-orange-50/70 border-b border-orange-100 text-stone-900">
                  <th className="py-3.5 px-4 font-bold uppercase tracking-wider text-[11px] whitespace-nowrap">Size</th>
                  <th className="py-3.5 px-4 font-bold uppercase tracking-wider text-[11px]">Vehicle Models</th>
                  <th className="py-3.5 px-4 font-bold uppercase tracking-wider text-[11px] text-right whitespace-nowrap">Price</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {EXCEL_SIZE_CHART.map((row, idx) => (
                  <tr key={idx} className="hover:bg-orange-50/30 transition-colors">
                    <td className="py-3 px-4 font-bold text-orange-700 whitespace-nowrap align-top">
                      {row.size}
                    </td>
                    <td className="py-3 px-4 text-stone-700 leading-relaxed">
                      {row.models}
                    </td>
                    <td className="py-3 px-4 font-black text-stone-950 text-right whitespace-nowrap align-top">
                      ₹{row.price.toLocaleString('en-IN')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}
