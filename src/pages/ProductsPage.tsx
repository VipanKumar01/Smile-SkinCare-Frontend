import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { products, categories } from '@/data/mockData';
import ProductCard from '@/components/ProductCard';
import ProductCardSkeleton from '@/components/ProductCardSkeleton';
import { useInfiniteScroll } from '@/hooks/useInfiniteScroll';
import { SlidersHorizontal, X, Loader2 } from 'lucide-react';

const ProductsPage = () => {
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get('category');
  const searchParam = searchParams.get('search');

  const [selectedCategory, setSelectedCategory] = useState<number | null>(categoryParam ? Number(categoryParam) : null);
  const [sortBy, setSortBy] = useState('popular');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 2000]);
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    let result = [...products];
    if (selectedCategory) result = result.filter((p) => p.categoryId === selectedCategory);
    if (searchParam) result = result.filter((p) => p.name.toLowerCase().includes(searchParam.toLowerCase()));
    result = result.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);
    if (sortBy === 'price-asc') result.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-desc') result.sort((a, b) => b.price - a.price);
    else if (sortBy === 'rating') result.sort((a, b) => b.rating - a.rating);
    else result.sort((a, b) => b.reviewCount - a.reviewCount);
    return result;
  }, [selectedCategory, searchParam, sortBy, priceRange]);

  const { visibleItems, hasMore, loaderRef } = useInfiniteScroll(filtered);
  const activeCategory = categories.find((c) => c.id === selectedCategory);

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-serif font-bold">{activeCategory ? activeCategory.name : searchParam ? `Results for "${searchParam}"` : 'All Products'}</h1>
        {activeCategory && <p className="text-muted-foreground mt-1">{activeCategory.description}</p>}
        <p className="text-sm text-muted-foreground mt-2">{filtered.length} products</p>
      </div>

      <div className="flex gap-8">
        {/* Filters - Desktop */}
        <aside className={`${showFilters ? 'fixed inset-0 z-50 bg-card p-6 overflow-y-auto md:static md:p-0 md:z-auto' : 'hidden'} md:block w-full md:w-56 shrink-0`}>
          <div className="flex items-center justify-between md:hidden mb-4">
            <h3 className="font-semibold">Filters</h3>
            <button onClick={() => setShowFilters(false)}><X className="w-5 h-5" /></button>
          </div>

          <div className="space-y-6">
            <div>
              <h4 className="text-sm font-semibold mb-3">Category</h4>
              <div className="space-y-2">
                <button onClick={() => setSelectedCategory(null)} className={`block text-sm w-full text-left px-3 py-1.5 rounded-md transition-colors ${!selectedCategory ? 'bg-primary text-primary-foreground' : 'hover:bg-accent'}`}>All</button>
                {categories.map((c) => (
                  <button key={c.id} onClick={() => setSelectedCategory(c.id)} className={`block text-sm w-full text-left px-3 py-1.5 rounded-md transition-colors ${selectedCategory === c.id ? 'bg-primary text-primary-foreground' : 'hover:bg-accent'}`}>{c.name}</button>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-sm font-semibold mb-3">Price Range</h4>
              <div className="flex gap-2 items-center">
                <input type="number" value={priceRange[0]} onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])} className="w-20 px-2 py-1.5 text-sm border border-border rounded-md bg-transparent" placeholder="Min" />
                <span className="text-muted-foreground">—</span>
                <input type="number" value={priceRange[1]} onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])} className="w-20 px-2 py-1.5 text-sm border border-border rounded-md bg-transparent" placeholder="Max" />
              </div>
            </div>

            <div>
              <h4 className="text-sm font-semibold mb-3">Sort By</h4>
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="w-full px-3 py-2 text-sm border border-border rounded-md bg-transparent">
                <option value="popular">Popular</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Rating</option>
              </select>
            </div>
          </div>
        </aside>

        {/* Products */}
        <div className="flex-1">
          <div className="md:hidden mb-4">
            <button onClick={() => setShowFilters(true)} className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg text-sm">
              <SlidersHorizontal className="w-4 h-4" /> Filters
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {visibleItems.map((p) => <ProductCard key={p.id} product={p} />)}
            {hasMore && Array.from({ length: 3 }).map((_, i) => <ProductCardSkeleton key={`skel-${i}`} />)}
          </div>
          {hasMore && (
            <div ref={loaderRef} className="flex justify-center py-8">
              <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
            </div>
          )}
          {filtered.length === 0 && (
            <div className="text-center py-16 text-muted-foreground">
              <p className="text-lg">No products found</p>
              <p className="text-sm mt-1">Try adjusting your filters</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;
