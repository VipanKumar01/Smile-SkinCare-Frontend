import { Link } from 'react-router-dom';
import { CheckCircle2, ShoppingBag, ClipboardList } from 'lucide-react';
import { motion } from 'framer-motion';

const OrderSuccessPage = () => {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center max-w-sm">
        <CheckCircle2 className="w-20 h-20 text-primary mx-auto mb-6" />
        <h1 className="text-2xl font-serif font-bold mb-2">Order Placed!</h1>
        <p className="text-muted-foreground mb-8">Thank you for shopping with SMILE. Your order is on its way!</p>
        <div className="flex flex-col gap-3">
          <Link to="/orders" className="flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-full font-medium hover:bg-sage-dark transition-colors">
            <ClipboardList className="w-4 h-4" /> View Orders
          </Link>
          <Link to="/products" className="flex items-center justify-center gap-2 px-6 py-3 border border-border rounded-full font-medium hover:bg-accent transition-colors">
            <ShoppingBag className="w-4 h-4" /> Continue Shopping
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default OrderSuccessPage;
