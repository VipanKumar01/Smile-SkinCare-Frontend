import { useAppSelector } from '@/store/hooks';
import { products } from '@/data/mockData';
import { Package } from 'lucide-react';
import { Link } from 'react-router-dom';

const OrdersPage = () => {
  const { user } = useAppSelector((s) => s.auth);
  const allOrders = useAppSelector((s) => s.orders.orders);
  if (!user) return null;

  const orders = allOrders.filter((o) => o.userId === user.id);

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <h1 className="text-3xl font-serif font-bold mb-8">Order History</h1>

      {orders.length === 0 ? (
        <div className="text-center py-16">
          <Package className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <p className="text-lg font-medium mb-2">No orders yet</p>
          <Link to="/products" className="text-primary hover:underline">Start Shopping</Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order.id} className="bg-card border border-border rounded-xl p-5">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <p className="font-medium text-sm">Order #{order.id}</p>
                  <p className="text-xs text-muted-foreground">{order.date}</p>
                </div>
                <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                  order.status === 'Delivered' ? 'bg-primary/10 text-primary' :
                  order.status === 'In Transit' ? 'bg-gold/10 text-gold' :
                  'bg-secondary text-secondary-foreground'
                }`}>{order.status}</span>
              </div>
              <div className="space-y-2">
                {order.items.map((item) => {
                  const product = products.find((p) => p.id === item.productId);
                  return (
                    <div key={item.productId} className="flex items-center gap-3">
                      {product && <img src={product.image} alt={product.name} className="w-10 h-10 rounded object-cover" />}
                      <div className="flex-1">
                        <p className="text-sm">{product?.name}</p>
                        <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                      </div>
                      <p className="text-sm font-medium">₹{item.price * item.quantity}</p>
                    </div>
                  );
                })}
              </div>
              <div className="border-t border-border mt-3 pt-3 flex justify-between items-center">
                <p className="text-xs text-muted-foreground">{order.address}</p>
                <p className="font-semibold">₹{order.total}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrdersPage;
