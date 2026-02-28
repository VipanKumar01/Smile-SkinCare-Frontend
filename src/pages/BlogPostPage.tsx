import { useParams, Link } from 'react-router-dom';
import { blogs, categories, products } from '@/data/mockData';
import { Clock, ArrowLeft, Share2 } from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import { toast } from 'sonner';

const BlogPostPage = () => {
  const { id } = useParams();
  const blog = blogs.find((b) => b.id === Number(id));

  if (!blog) return <div className="container mx-auto px-4 py-16 text-center"><p>Blog not found</p></div>;

  const cat = categories.find((c) => c.id === blog.categoryId);
  const relatedProducts = blog.categoryId ? products.filter((p) => p.categoryId === blog.categoryId).slice(0, 4) : products.slice(0, 4);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success('Link copied!');
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <Link to="/blog" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-6">
        <ArrowLeft className="w-4 h-4" /> All Articles
      </Link>

      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 text-sm text-muted-foreground mb-3">
            {cat && <span className="text-primary font-medium">{cat.name}</span>}
            <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {blog.readTime}</span>
            <span>{blog.date}</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-serif font-bold mb-2">{blog.title}</h1>
          <p className="text-lg text-muted-foreground">{blog.subtitle}</p>
          <div className="flex items-center justify-between mt-4">
            <p className="text-sm text-muted-foreground">By {blog.author}</p>
            <button onClick={handleShare} className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <Share2 className="w-4 h-4" /> Share
            </button>
          </div>
        </div>

        {/* Image */}
        <div className="aspect-[2/1] rounded-2xl overflow-hidden mb-8">
          <img src={blog.image} alt={blog.title} className="w-full h-full object-cover" />
        </div>

        {/* Table of Contents */}
        <div className="bg-accent rounded-xl p-5 mb-8">
          <h3 className="font-semibold text-sm mb-3">Table of Contents</h3>
          <ol className="space-y-1.5">
            {blog.tableOfContents.map((item, i) => (
              <li key={i}>
                <a href={`#section-${i}`} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  {i + 1}. {item}
                </a>
              </li>
            ))}
          </ol>
        </div>

        {/* Content */}
        <article className="prose-sm space-y-8">
          {blog.headings.map((heading, i) => (
            <section key={i} id={`section-${i}`}>
              <h2 className="text-xl font-serif font-bold mb-3">{heading}</h2>
              <p className="text-muted-foreground leading-relaxed">{blog.descriptions[i]}</p>
            </section>
          ))}
        </article>

        {/* SEO Meta Display */}
        <div className="mt-8 flex flex-wrap gap-2">
          {blog.seoKeywords.map((kw) => (
            <span key={kw} className="px-2.5 py-1 bg-accent text-xs font-medium rounded-full text-muted-foreground">{kw}</span>
          ))}
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-16">
          <h2 className="text-2xl font-serif font-bold mb-6">Products Mentioned</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {relatedProducts.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}
    </div>
  );
};

export default BlogPostPage;
