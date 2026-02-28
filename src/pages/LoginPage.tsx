import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { login } from '@/store/authSlice';
import { Smile } from 'lucide-react';
import { toast } from 'sonner';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { isAuthenticated } = useAppSelector((s) => s.auth);

  if (isAuthenticated) { navigate('/'); return null; }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(login({ email, password }));
    // Check after dispatch
    setTimeout(() => {
      const user = localStorage.getItem('smile_user');
      if (user) {
        toast.success('Welcome back!');
        navigate('/');
      } else {
        toast.error('Invalid email or password');
      }
    }, 0);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <Smile className="w-10 h-10 text-primary mx-auto mb-2" />
          <h1 className="text-2xl font-serif font-bold">Welcome Back</h1>
          <p className="text-sm text-muted-foreground mt-1">Sign in to your SMILE account</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1.5">Email</label>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-4 py-2.5 border border-border rounded-lg bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-ring" placeholder="user@test.com" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5">Password</label>
            <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="w-full px-4 py-2.5 border border-border rounded-lg bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-ring" placeholder="password123" />
          </div>
          <button type="submit" className="w-full py-2.5 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-sage-dark transition-colors">
            Sign In
          </button>
        </form>

        <p className="text-center text-sm text-muted-foreground mt-6">
          Don't have an account? <Link to="/signup" className="text-primary hover:underline">Sign Up</Link>
        </p>
        <div className="mt-4 p-3 bg-accent rounded-lg text-xs text-muted-foreground">
          <p className="font-medium mb-1">Test accounts:</p>
          <p>user@test.com / password123</p>
          <p>demo@smile.com / welcome123</p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
