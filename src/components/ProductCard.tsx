import { Heart, Star, ShoppingBag, Plus, Minus } from 'lucide-react';
import { Link } from 'react-router-dom';
import LazyImage from '@/components/LazyImage';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { addToCart, updateQuantity } from '@/store/cartSlice';
import { toggleWishlist } from '@/store/wishlistSlice';
import { Product, categories } from '@/data/mockData';
import { motion } from 'framer-motion';
import { toast } from 'sonner';

const ProductCard = ({ product }: { product: Product }) => {
  const dispatch = useAppDispatch();
  const cartItem = useAppSelector((s) => s.cart.items.find((i) => i.productId === product.id));
  const isWishlisted = useAppSelector((s) => s.wishlist.items.includes(product.id));
  const category = categories.find((c) => c.id === product.categoryId);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(addToCart({ productId: product.id, name: product.name, price: product.price, image: product.image, quantity: 1 }));
    toast.success(`${product.name} added to cart`);
  };

  const handleQuantity = (e: React.MouseEvent, delta: number) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(updateQuantity({ productId: product.id, quantity: (cartItem?.quantity || 0) + delta }));
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(toggleWishlist(product.id));
    toast.success(isWishlisted ? 'Removed from wishlist' : 'Added to wishlist');
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
      <Link to={`/product/${product.id}`} className="group block">
        <div className="bg-card rounded-xl border border-border overflow-hidden hover:shadow-lg transition-shadow duration-300">
          {/* Image */}
          <div className="relative aspect-square overflow-hidden bg-muted">
            <LazyImage src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            <button onClick={handleWishlist} className="absolute top-3 right-3 p-2 rounded-full bg-card/80 backdrop-blur-sm hover:bg-card transition-colors">
              <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-pink-dark text-pink-dark' : 'text-foreground/50'}`} />
            </button>
            {product.tags?.[0] && (
              <span className="absolute top-3 left-3 px-2.5 py-0.5 text-xs font-medium bg-primary text-primary-foreground rounded-full">
                {product.tags[0]}
              </span>
            )}
          </div>

          {/* Info */}
          <div className="p-4">
            {category && <p className="text-xs font-medium text-primary mb-1">{category.name}</p>}
            <h3 className="font-medium text-sm text-foreground line-clamp-1 group-hover:text-primary transition-colors">{product.name}</h3>

            {/* Rating */}
            <div className="flex items-center gap-1 mt-1.5">
              <Star className="w-3.5 h-3.5 fill-gold text-gold" />
              <span className="text-xs font-medium text-foreground">{product.rating}</span>
              <span className="text-xs text-muted-foreground">({product.reviewCount})</span>
            </div>

            {/* Price + Cart */}
            <div className="flex items-center justify-between mt-3">
              <div className="flex items-baseline gap-1.5">
                <span className="font-semibold text-foreground">₹{product.price}</span>
                {product.originalPrice && (
                  <span className="text-xs text-muted-foreground line-through">₹{product.originalPrice}</span>
                )}
              </div>

              {cartItem ? (
                <div className="flex items-center gap-1.5" onClick={(e) => e.preventDefault()}>
                  <button onClick={(e) => handleQuantity(e, -1)} className="p-1 rounded-md bg-accent hover:bg-primary hover:text-primary-foreground transition-colors">
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-sm font-medium w-5 text-center">{cartItem.quantity}</span>
                  <button onClick={(e) => handleQuantity(e, 1)} className="p-1 rounded-md bg-accent hover:bg-primary hover:text-primary-foreground transition-colors">
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <button onClick={handleAddToCart} className="p-2 rounded-lg bg-primary text-primary-foreground hover:bg-sage-dark transition-colors">
                  <ShoppingBag className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProductCard;
