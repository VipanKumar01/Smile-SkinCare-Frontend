import { Link } from 'react-router-dom';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { updateUser } from '@/store/authSlice';
import { MapPin, Plus, User as UserIcon } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

const ProfilePage = () => {
  const { user } = useAppSelector((s) => s.auth);
  const dispatch = useAppDispatch();
  const [newAddress, setNewAddress] = useState('');
  const [showAddAddress, setShowAddAddress] = useState(false);

  const orders = useAppSelector((s) => s.orders.orders);

  if (!user) return null;

  const userOrders = orders.filter((o) => o.userId === user.id);

  const handleAddAddress = () => {
    if (!newAddress.trim()) return;
    dispatch(updateUser({ addresses: [...user.addresses, newAddress.trim()] }));
    setNewAddress('');
    setShowAddAddress(false);
    toast.success('Address added');
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <h1 className="text-3xl font-serif font-bold mb-8">My Profile</h1>

      {/* User Info */}
      <div className="bg-card border border-border rounded-xl p-6 mb-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
            <UserIcon className="w-7 h-7 text-primary" />
          </div>
          <div>
            <h2 className="font-semibold text-lg">{user.name}</h2>
            <p className="text-sm text-muted-foreground">{user.email}</p>
            <p className="text-sm text-muted-foreground">{user.phone}</p>
          </div>
        </div>
      </div>

      {/* Addresses */}
      <div className="bg-card border border-border rounded-xl p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold">Saved Addresses</h3>
          <button onClick={() => setShowAddAddress(!showAddAddress)} className="text-sm text-primary hover:underline flex items-center gap-1">
            <Plus className="w-4 h-4" /> Add
          </button>
        </div>
        {showAddAddress && (
          <div className="flex gap-2 mb-4">
            <input value={newAddress} onChange={(e) => setNewAddress(e.target.value)} placeholder="Enter address" className="flex-1 px-3 py-2 border border-border rounded-lg text-sm bg-transparent focus:outline-none focus:ring-2 focus:ring-ring" />
            <button onClick={handleAddAddress} className="px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-sage-dark transition-colors">Save</button>
          </div>
        )}
        <div className="space-y-2">
          {user.addresses.map((addr, i) => (
            <div key={i} className="flex items-start gap-2 p-3 bg-accent rounded-lg">
              <MapPin className="w-4 h-4 mt-0.5 text-primary shrink-0" />
              <span className="text-sm">{addr}</span>
            </div>
          ))}
          {user.addresses.length === 0 && <p className="text-sm text-muted-foreground">No saved addresses</p>}
        </div>
      </div>

      {/* Quick Links */}
      <div className="flex gap-3">
        <Link to="/orders" className="flex-1 text-center py-3 border border-border rounded-xl text-sm font-medium hover:bg-accent transition-colors">
          Order History ({userOrders.length})
        </Link>
        <Link to="/wishlist" className="flex-1 text-center py-3 border border-border rounded-xl text-sm font-medium hover:bg-accent transition-colors">
          Wishlist
        </Link>
      </div>
    </div>
  );
};

export default ProfilePage;
