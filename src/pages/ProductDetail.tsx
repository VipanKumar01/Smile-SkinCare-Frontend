import { useParams, Link } from 'react-router-dom';
import { products, categories } from '@/data/mockData';
import { Star, Heart, ShoppingBag, Minus, Plus, ArrowLeft, AlertCircle } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { addToCart, updateQuantity } from '@/store/cartSlice';
import { toggleWishlist } from '@/store/wishlistSlice';
import ProductCard from '@/components/ProductCard';
import { toast } from 'sonner';

const ProductDetail = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));
  const dispatch = useAppDispatch();
  const cartItem = useAppSelector((s) => s.cart.items.find((i) => i.productId === Number(id)));
  const isWishlisted = useAppSelector((s) => s.wishlist.items.includes(Number(id)));

  if (!product) return <div className="container mx-auto px-4 py-16 text-center"><p>Product not found</p><Link to="/products" className="text-primary hover:underline mt-4 inline-block">Back to shop</Link></div>;

  const category = categories.find((c) => c.id === product.categoryId);
  const related = products.filter((p) => p.categoryId === product.categoryId && p.id !== product.id).slice(0, 4);

  const handleAdd = () => {
    dispatch(addToCart({ productId: product.id, name: product.name, price: product.price, image: product.image, quantity: 1 }));
    toast.success('Added to cart');
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <Link to="/products" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-6">
        <ArrowLeft className="w-4 h-4" /> Back to shop
      </Link>

      <div className="grid md:grid-cols-2 gap-8 md:gap-12">
        {/* Image */}
        <div className="aspect-square rounded-2xl overflow-hidden bg-muted">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
        </div>

        {/* Details */}
        <div className="flex flex-col">
          {category && <Link to={`/products?category=${category.id}`} className="text-sm font-medium text-primary mb-2">{category.name}</Link>}
          <h1 className="text-3xl font-serif font-bold text-foreground mb-2">{product.name}</h1>

          <div className="flex items-center gap-2 mb-4">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-gold text-gold" />
              <span className="text-sm font-medium">{product.rating}</span>
            </div>
            <span className="text-sm text-muted-foreground">({product.reviewCount} reviews)</span>
          </div>

          <div className="flex items-baseline gap-2 mb-6">
            <span className="text-2xl font-bold text-foreground">₹{product.price}</span>
            {product.originalPrice && (
              <>
                <span className="text-lg text-muted-foreground line-through">₹{product.originalPrice}</span>
                <span className="text-sm font-medium text-primary">
                  {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% off
                </span>
              </>
            )}
          </div>

          <p className="text-muted-foreground leading-relaxed mb-6">{product.description}</p>

          {/* Meta */}
          <div className="space-y-2 text-sm mb-6">
            <p><span className="text-muted-foreground">Expiry:</span> <span className="font-medium">{product.expiryDate}</span></p>
            {product.allergens !== 'None' && (
              <div className="flex items-center gap-1.5 text-gold">
                <AlertCircle className="w-4 h-4" />
                <span>Contains: {product.allergens}</span>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex gap-3 mt-auto">
            {cartItem ? (
              <div className="flex items-center gap-3 border border-border rounded-full px-4 py-2">
                <button onClick={() => dispatch(updateQuantity({ productId: product.id, quantity: cartItem.quantity - 1 }))} className="p-1 hover:bg-accent rounded-md">
                  <Minus className="w-4 h-4" />
                </button>
                <span className="font-medium w-6 text-center">{cartItem.quantity}</span>
                <button onClick={() => dispatch(updateQuantity({ productId: product.id, quantity: cartItem.quantity + 1 }))} className="p-1 hover:bg-accent rounded-md">
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button onClick={handleAdd} className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-full font-medium hover:bg-sage-dark transition-colors">
                <ShoppingBag className="w-4 h-4" /> Add to Cart
              </button>
            )}
            <button onClick={() => { dispatch(toggleWishlist(product.id)); toast.success(isWishlisted ? 'Removed from wishlist' : 'Added to wishlist'); }} className={`p-3 rounded-full border transition-colors ${isWishlisted ? 'bg-secondary border-pink-dark text-pink-dark' : 'border-border hover:bg-accent'}`}>
              <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
            </button>
          </div>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="text-2xl font-serif font-bold mb-6">You May Also Like</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {related.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}
    </div>
  );
};

export default ProductDetail;
