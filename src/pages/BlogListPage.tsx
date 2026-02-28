import { Link } from 'react-router-dom';
import { blogs, categories } from '@/data/mockData';
import { Clock, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const BlogListPage = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-serif font-bold mb-3">Skin Care Journal</h1>
        <p className="text-muted-foreground max-w-md mx-auto">Expert tips, ingredient guides, and routines for your best skin ever.</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {blogs.map((blog, i) => {
          const cat = categories.find((c) => c.id === blog.categoryId);
          return (
            <motion.div key={blog.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
              <Link to={`/blog/${blog.id}`} className="group block bg-card border border-border rounded-xl overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-[16/9] overflow-hidden">
                  <img src={blog.image} alt={blog.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-3 text-xs text-muted-foreground mb-2">
                    {cat && <span className="text-primary font-medium">{cat.name}</span>}
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {blog.readTime}</span>
                  </div>
                  <h2 className="font-serif font-bold text-lg mb-1 group-hover:text-primary transition-colors">{blog.title}</h2>
                  <p className="text-sm text-muted-foreground line-clamp-2">{blog.subtitle}</p>
                  <div className="flex items-center gap-1 mt-3 text-sm text-primary font-medium">
                    Read More <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default BlogListPage;
