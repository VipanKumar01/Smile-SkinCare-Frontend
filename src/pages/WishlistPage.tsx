import { products } from '@/data/mockData';
import { useAppSelector } from '@/store/hooks';
import ProductCard from '@/components/ProductCard';
import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

const WishlistPage = () => {
  const wishlistIds = useAppSelector((s) => s.wishlist.items);
  const wishlistProducts = products.filter((p) => wishlistIds.includes(p.id));

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-serif font-bold mb-8">Wishlist</h1>

      {wishlistProducts.length === 0 ? (
        <div className="text-center py-16">
          <Heart className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <p className="text-lg font-medium mb-2">Your wishlist is empty</p>
          <Link to="/products" className="text-primary hover:underline">Discover products</Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {wishlistProducts.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  );
};

export default WishlistPage;
