import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Heart, Search, User, Menu, X, ChevronDown } from 'lucide-react';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { logout } from '@/store/authSlice';
import { categories } from '@/data/mockData';
import { products } from '@/data/mockData';
import { motion, AnimatePresence } from 'framer-motion';
import logo from '/Image logo.png';

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<typeof products>([]);
  const [profileOpen, setProfileOpen] = useState(false);
  const [categoryOpen, setCategoryOpen] = useState(false);
  const cartItems = useAppSelector((s) => s.cart.items);
  const wishlistItems = useAppSelector((s) => s.wishlist.items);
  const { isAuthenticated, user } = useAppSelector((s) => s.auth);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const searchRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  const cartCount = cartItems.reduce((a, b) => a + b.quantity, 0);

  useEffect(() => {
    if (searchQuery.trim()) {
      const timer = setTimeout(() => {
        setSearchResults(
          products.filter((p) => p.name.toLowerCase().includes(searchQuery.toLowerCase())).slice(0, 5)
        );
      }, 300);
      return () => clearTimeout(timer);
    } else {
      setSearchResults([]);
    }
  }, [searchQuery]);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
        setSearchQuery('');
      }
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-card/95 backdrop-blur-md border-b border-border shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-1.5 group">
            <img src={logo} className="w-10 h-10 text-primary group-hover:scale-110 transition-transform" />
            <span className="text-xl font-serif font-bold tracking-tight text-foreground">SMILE</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            <Link to="/" className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors">Home</Link>
            
            <Link to="/blog" className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors">Blog</Link>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            {/* Search */}
            <div ref={searchRef} className="relative">
              <button onClick={() => setSearchOpen(!searchOpen)} className="p-2 rounded-full hover:bg-accent transition-colors">
                <Search className="w-5 h-5 text-foreground/70" />
              </button>
              <AnimatePresence>
                {searchOpen && (
                  <motion.div
                    initial={{ opacity: 0, width: 0 }}
                    animate={{ opacity: 1, width: 280 }}
                    exit={{ opacity: 0, width: 0 }}
                    className="absolute right-0 top-full mt-2 bg-card border border-border rounded-lg shadow-lg overflow-hidden"
                  >
                    <input
                      autoFocus
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      onKeyDown={(e) => { if (e.key === 'Enter' && searchQuery.trim()) { navigate(`/products?search=${searchQuery}`); setSearchOpen(false); setSearchQuery(''); } }}
                      placeholder="Search products..."
                      className="w-full px-4 py-3 text-sm bg-transparent outline-none"
                    />
                    {searchResults.length > 0 && (
                      <div className="border-t border-border">
                        {searchResults.map((p) => (
                          <Link key={p.id} to={`/product/${p.id}`} onClick={() => { setSearchOpen(false); setSearchQuery(''); }} className="flex items-center gap-3 px-4 py-2 hover:bg-accent transition-colors">
                            <img src={p.image} alt={p.name} className="w-8 h-8 rounded object-cover" />
                            <div>
                              <p className="text-sm font-medium">{p.name}</p>
                              <p className="text-xs text-muted-foreground">₹{p.price}</p>
                            </div>
                          </Link>
                        ))}
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Wishlist */}
            <Link to="/wishlist" className="p-2 rounded-full hover:bg-accent transition-colors relative">
              <Heart className="w-5 h-5 text-foreground/70" />
              {wishlistItems.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-primary text-primary-foreground text-[10px] rounded-full flex items-center justify-center font-medium">
                  {wishlistItems.length}
                </span>
              )}
            </Link>

            {/* Cart */}
            <Link to="/cart" className="p-2 rounded-full hover:bg-accent transition-colors relative">
              <ShoppingBag className="w-5 h-5 text-foreground/70" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-primary text-primary-foreground text-[10px] rounded-full flex items-center justify-center font-medium">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Profile */}
            <div ref={profileRef} className="relative">
              <button onClick={() => setProfileOpen(!profileOpen)} className="p-2 rounded-full hover:bg-accent transition-colors">
                <User className="w-5 h-5 text-foreground/70" />
              </button>
              <AnimatePresence>
                {profileOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    className="absolute right-0 top-full mt-2 w-48 bg-card border border-border rounded-lg shadow-lg py-2"
                  >
                    {isAuthenticated ? (
                      <>
                        <p className="px-4 py-2 text-xs text-muted-foreground">Hi, {user?.name?.split(' ')[0]}</p>
                        <Link to="/profile" onClick={() => setProfileOpen(false)} className="block px-4 py-2 text-sm hover:bg-accent transition-colors">Profile</Link>
                        <Link to="/orders" onClick={() => setProfileOpen(false)} className="block px-4 py-2 text-sm hover:bg-accent transition-colors">Orders</Link>
                        <button onClick={() => { dispatch(logout()); setProfileOpen(false); }} className="w-full text-left px-4 py-2 text-sm text-destructive hover:bg-accent transition-colors">Logout</button>
                      </>
                    ) : (
                      <>
                        <Link to="/login" onClick={() => setProfileOpen(false)} className="block px-4 py-2 text-sm hover:bg-accent transition-colors">Login</Link>
                        <Link to="/signup" onClick={() => setProfileOpen(false)} className="block px-4 py-2 text-sm hover:bg-accent transition-colors">Sign Up</Link>
                      </>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Mobile Menu */}
            <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden p-2 rounded-full hover:bg-accent transition-colors">
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden border-t border-border bg-card overflow-hidden"
          >
            <div className="px-4 py-4 space-y-3">
              <Link to="/" onClick={() => setMobileOpen(false)} className="block py-2 text-sm font-medium">Home</Link>
              <Link to="/products" onClick={() => setMobileOpen(false)} className="block py-2 text-sm font-medium">All Products</Link>
              {categories.map((c) => (
                <Link key={c.id} to={`/products?category=${c.id}`} onClick={() => setMobileOpen(false)} className="block py-2 text-sm pl-4 text-muted-foreground">{c.name}</Link>
              ))}
              <Link to="/blog" onClick={() => setMobileOpen(false)} className="block py-2 text-sm font-medium">Blog</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
