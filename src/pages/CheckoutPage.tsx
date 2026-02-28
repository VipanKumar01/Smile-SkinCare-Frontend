import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { clearCart } from '@/store/cartSlice';
import { addOrder } from '@/store/ordersSlice';
import { updateUser } from '@/store/authSlice';
import { Check, MapPin, CreditCard, Plus } from 'lucide-react';
import { toast } from 'sonner';

const CheckoutPage = () => {
  const { user } = useAppSelector((s) => s.auth);
  const items = useAppSelector((s) => s.cart.items);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [selectedAddress, setSelectedAddress] = useState(user?.addresses[0] || '');
  const [newAddress, setNewAddress] = useState('');
  const [showNewAddress, setShowNewAddress] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [placing, setPlacing] = useState(false);

  if (!user || items.length === 0) { navigate('/cart'); return null; }

  const subtotal = items.reduce((a, b) => a + b.price * b.quantity, 0);
  const tax = Math.round(subtotal * 0.18);
  const total = subtotal + tax;

  const handleAddAddress = () => {
    if (!newAddress.trim()) return;
    dispatch(updateUser({ addresses: [...user.addresses, newAddress.trim()] }));
    setSelectedAddress(newAddress.trim());
    setNewAddress('');
    setShowNewAddress(false);
  };

  const handlePlaceOrder = () => {
    if (!selectedAddress) { toast.error('Please select a delivery address'); return; }
    setPlacing(true);
    setTimeout(() => {
      const order = {
        id: 'ORD' + Date.now(),
        userId: user.id,
        items: items.map((i) => ({ productId: i.productId, quantity: i.quantity, price: i.price })),
        total,
        status: 'Processing',
        date: new Date().toISOString().split('T')[0],
        address: selectedAddress,
      };
      dispatch(addOrder(order));
      dispatch(clearCart());
      toast.success('Order placed successfully!');
      navigate('/order-success');
    }, 1500);
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <h1 className="text-3xl font-serif font-bold mb-8">Checkout</h1>

      <div className="space-y-6">
        {/* Address */}
        <div className="bg-card border border-border rounded-xl p-6">
          <h3 className="font-semibold mb-4 flex items-center gap-2"><MapPin className="w-4 h-4 text-primary" /> Delivery Address</h3>
          <div className="space-y-2">
            {user.addresses.map((addr) => (
              <label key={addr} className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer border transition-colors ${selectedAddress === addr ? 'border-primary bg-primary/5' : 'border-border hover:bg-accent'}`}>
                <input type="radio" name="address" checked={selectedAddress === addr} onChange={() => setSelectedAddress(addr)} className="accent-primary" />
                <span className="text-sm">{addr}</span>
              </label>
            ))}
          </div>
          {showNewAddress ? (
            <div className="flex gap-2 mt-3">
              <input value={newAddress} onChange={(e) => setNewAddress(e.target.value)} placeholder="Enter new address" className="flex-1 px-3 py-2 border border-border rounded-lg text-sm bg-transparent focus:outline-none focus:ring-2 focus:ring-ring" />
              <button onClick={handleAddAddress} className="px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm">Add</button>
            </div>
          ) : (
            <button onClick={() => setShowNewAddress(true)} className="flex items-center gap-1 text-sm text-primary mt-3 hover:underline"><Plus className="w-4 h-4" /> Add new address</button>
          )}
        </div>

        {/* Payment */}
        <div className="bg-card border border-border rounded-xl p-6">
          <h3 className="font-semibold mb-4 flex items-center gap-2"><CreditCard className="w-4 h-4 text-primary" /> Payment Method</h3>
          <div className="space-y-2">
            {[['cod', 'Cash on Delivery'], ['upi', 'UPI'], ['card', 'Credit/Debit Card']].map(([val, label]) => (
              <label key={val} className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer border transition-colors ${paymentMethod === val ? 'border-primary bg-primary/5' : 'border-border hover:bg-accent'}`}>
                <input type="radio" name="payment" checked={paymentMethod === val} onChange={() => setPaymentMethod(val)} className="accent-primary" />
                <span className="text-sm">{label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Summary */}
        <div className="bg-card border border-border rounded-xl p-6">
          <h3 className="font-semibold mb-4">Order Summary</h3>
          <div className="space-y-2 text-sm">
            {items.map((item) => (
              <div key={item.productId} className="flex justify-between">
                <span className="text-muted-foreground">{item.name} × {item.quantity}</span>
                <span>₹{item.price * item.quantity}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-border mt-4 pt-4 space-y-1 text-sm">
            <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>₹{subtotal}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Tax (18%)</span><span>₹{tax}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Shipping</span><span className="text-primary">Free</span></div>
          </div>
          <div className="border-t border-border mt-3 pt-3 flex justify-between font-semibold text-lg">
            <span>Total</span><span>₹{total}</span>
          </div>
        </div>

        <button onClick={handlePlaceOrder} disabled={placing} className="w-full py-3 bg-primary text-primary-foreground rounded-full font-medium hover:bg-sage-dark transition-colors disabled:opacity-60 flex items-center justify-center gap-2">
          {placing ? 'Placing Order...' : <><Check className="w-4 h-4" /> Place Order</>}
        </button>
      </div>
    </div>
  );
};

export default CheckoutPage;
