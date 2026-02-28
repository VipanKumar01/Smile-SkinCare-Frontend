import { Link } from 'react-router-dom';
import { categories } from '@/data/mockData';
import logo from '/Image logo.png';

const Footer = () => (
  <footer className="bg-foreground text-background/80 mt-20">
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-1.5 mb-4">
            <img src={logo} className="w-9 h-9 text-primary" />
            <span className="text-lg font-serif font-bold text-background">SMILE Skin care</span>
          </div>
          <p className="text-sm text-background/60">Your trusted partner in skincare. Clean ingredients, visible results, radiant skin.</p>
        </div>
        <div>
          <h4 className="font-semibold text-sm text-background mb-3">Shop</h4>
          <div className="space-y-2">
            {categories.map((c) => (
              <Link key={c.id} to={`/products?category=${c.id}`} className="block text-sm text-background/60 hover:text-background transition-colors">{c.name}</Link>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-semibold text-sm text-background mb-3">Company</h4>
          <div className="space-y-2">
            <Link to="/blog" className="block text-sm text-background/60 hover:text-background transition-colors">Blog</Link>
            <span className="block text-sm text-background/60">About Us</span>
            <span className="block text-sm text-background/60">Contact</span>
          </div>
        </div>
        <div>
          <h4 className="font-semibold text-sm text-background mb-3">Support</h4>
          <div className="space-y-2">
            <span className="block text-sm text-background/60">help@smileskincare.com</span>
            <span className="block text-sm text-background/60">+91 1800-SMILE-00</span>
            <span className="block text-sm text-background/60">Mon-Sat, 9AM-6PM IST</span>
          </div>
        </div>
      </div>
      <div className="border-t border-background/10 mt-8 pt-6 text-center text-xs text-background/40">
        © 2025 SMILE Skin Care. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
