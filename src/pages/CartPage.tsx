import { Link } from 'react-router-dom';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { removeFromCart, updateQuantity, clearCart } from '@/store/cartSlice';
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft } from 'lucide-react';

const CartPage = () => {
  const items = useAppSelector((s) => s.cart.items);
  const isAuth = useAppSelector((s) => s.auth.isAuthenticated);
  const dispatch = useAppDispatch();

  const subtotal = items.reduce((a, b) => a + b.price * b.quantity, 0);
  const tax = Math.round(subtotal * 0.18);
  const total = subtotal + tax;

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <ShoppingBag className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
        <h2 className="text-2xl font-serif font-bold mb-2">Your cart is empty</h2>
        <p className="text-muted-foreground mb-6">Add some products to get started</p>
        <Link to="/products" className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-full font-medium hover:bg-sage-dark transition-colors">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Link to="/products" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-6">
        <ArrowLeft className="w-4 h-4" /> Continue Shopping
      </Link>
      <h1 className="text-3xl font-serif font-bold mb-8">Shopping Cart</h1>

      <div className="grid md:grid-cols-3 gap-8">
        {/* Items */}
        <div className="md:col-span-2 space-y-4">
          {items.map((item) => (
            <div key={item.productId} className="flex gap-4 p-4 bg-card border border-border rounded-xl">
              <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-lg" />
              <div className="flex-1">
                <Link to={`/product/${item.productId}`} className="font-medium hover:text-primary transition-colors">{item.name}</Link>
                <p className="text-sm text-muted-foreground mt-0.5">₹{item.price}</p>
                <div className="flex items-center gap-3 mt-3">
                  <div className="flex items-center gap-2 border border-border rounded-lg px-2 py-1">
                    <button onClick={() => dispatch(updateQuantity({ productId: item.productId, quantity: item.quantity - 1 }))} className="p-0.5 hover:bg-accent rounded"><Minus className="w-3.5 h-3.5" /></button>
                    <span className="text-sm font-medium w-5 text-center">{item.quantity}</span>
                    <button onClick={() => dispatch(updateQuantity({ productId: item.productId, quantity: item.quantity + 1 }))} className="p-0.5 hover:bg-accent rounded"><Plus className="w-3.5 h-3.5" /></button>
                  </div>
                  <button onClick={() => dispatch(removeFromCart(item.productId))} className="text-muted-foreground hover:text-destructive transition-colors"><Trash2 className="w-4 h-4" /></button>
                </div>
              </div>
              <p className="font-semibold">₹{item.price * item.quantity}</p>
            </div>
          ))}
          <button onClick={() => dispatch(clearCart())} className="text-sm text-muted-foreground hover:text-destructive transition-colors">Clear Cart</button>
        </div>

        {/* Summary */}
        <div className="bg-card border border-border rounded-xl p-6 h-fit sticky top-24">
          <h3 className="font-semibold mb-4">Order Summary</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>₹{subtotal}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Tax (18% GST)</span><span>₹{tax}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Shipping</span><span className="text-primary">Free</span></div>
          </div>
          <div className="border-t border-border mt-4 pt-4 flex justify-between font-semibold">
            <span>Total</span><span>₹{total}</span>
          </div>
          {isAuth ? (
            <Link to="/checkout" className="block w-full text-center mt-4 px-6 py-3 bg-primary text-primary-foreground rounded-full font-medium hover:bg-sage-dark transition-colors">
              Proceed to Checkout
            </Link>
          ) : (
            <Link to="/login" className="block w-full text-center mt-4 px-6 py-3 bg-primary text-primary-foreground rounded-full font-medium hover:bg-sage-dark transition-colors">
              Login to Checkout
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default CartPage;
