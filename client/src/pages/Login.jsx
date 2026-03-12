import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '', remember: false });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = e => {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { needsProfile } = await login(form.email, form.password);
      navigate(needsProfile ? '/profile' : '/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen font-poppins">
      {/* Simple top bar */}
      <nav className="fixed top-0 left-0 right-0 bg-white shadow-soft z-50 py-4">
        <div className="max-w-6xl mx-auto px-5 flex justify-between items-center">
          <Link to="/" className="text-primary text-2xl font-bold no-underline">Motherly</Link>
          <Link to="/signup" className="px-6 py-2 rounded-full bg-gradient-to-br from-primary to-primary-dark text-white font-medium no-underline text-sm">Create Account</Link>
        </div>
      </nav>

      <section className="pt-24 pb-16 min-h-screen bg-bg-light flex items-center">
        <div className="max-w-6xl mx-auto px-5 w-full">
          <div className="grid md:grid-cols-2 gap-0 rounded-3xl overflow-hidden shadow-softlg bg-white max-w-5xl mx-auto">
            {/* Image side */}
            <div className="relative hidden md:block">
              <img src="/mother-day-cartoon-illustration-mother-hugging-her-daughter-vector.jpg" alt="Mother hugging daughter" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent flex flex-col justify-end p-10">
                <h2 className="text-white text-3xl font-bold mb-2">Welcome Back!</h2>
                <p className="text-white/90">Continue your motherhood journey with us</p>
              </div>
            </div>

            {/* Form side */}
            <div className="flex flex-col justify-center p-8 md:p-12">
              <h1 className="text-3xl font-bold text-gray-800 mb-2">Sign In to Your Account</h1>
              <p className="text-gray-500 mb-8">Access your personalized dashboard and resources</p>

              {error && (
                <div className="mb-5 p-4 bg-red-50 border border-red-200 text-red-600 rounded-xl text-sm">{error}</div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-gray-700 font-medium text-sm mb-1">Email Address</label>
                  <input type="email" name="email" value={form.email} onChange={handleChange} required placeholder="your.email@example.com"
                    className="w-full px-4 py-3 border border-border-color rounded-xl text-gray-800 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-sm" />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium text-sm mb-1">Password</label>
                  <input type="password" name="password" value={form.password} onChange={handleChange} required placeholder="Enter your password"
                    className="w-full px-4 py-3 border border-border-color rounded-xl text-gray-800 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-sm" />
                </div>
                <div className="flex justify-between items-center">
                  <label className="flex items-center gap-2 cursor-pointer text-sm text-gray-600">
                    <input type="checkbox" name="remember" checked={form.remember} onChange={handleChange} className="accent-primary w-4 h-4" />
                    Remember me
                  </label>
                  <a href="#" className="text-primary text-sm no-underline hover:underline">Forgot password?</a>
                </div>

                <button type="submit" disabled={loading}
                  className="w-full py-3.5 rounded-full bg-gradient-to-br from-primary to-primary-dark text-white font-semibold hover:-translate-y-0.5 hover:shadow-softlg transition-all disabled:opacity-60 disabled:cursor-not-allowed">
                  {loading ? 'Signing in...' : 'Sign In'}
                </button>

                <div className="relative flex items-center gap-3 my-4">
                  <div className="flex-1 h-px bg-border-color" />
                  <span className="text-gray-400 text-sm">or continue with</span>
                  <div className="flex-1 h-px bg-border-color" />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <button type="button" onClick={() => navigate('/profile')}
                    className="flex items-center justify-center gap-2 py-2.5 border border-border-color rounded-xl text-gray-700 text-sm font-medium hover:bg-gray-50 transition-all">
                    🔵 Google
                  </button>
                  <button type="button" onClick={() => navigate('/profile')}
                    className="flex items-center justify-center gap-2 py-2.5 border border-border-color rounded-xl text-gray-700 text-sm font-medium hover:bg-gray-50 transition-all">
                    📘 Facebook
                  </button>
                </div>
              </form>

              <p className="text-center mt-6 text-gray-500 text-sm">
                Don't have an account? <Link to="/signup" className="text-primary font-medium no-underline hover:underline">Sign Up</Link>
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
