import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function Signup() {
  const [form, setForm] = useState({ fullName: '', email: '', password: '', confirmPassword: '', terms: false, newsletter: false });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = e => {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    if (form.password.length < 8) return setError('Password must be at least 8 characters long');
    if (form.password !== form.confirmPassword) return setError('Passwords do not match');
    if (!form.terms) return setError('Please accept the Terms of Service and Privacy Policy');

    setLoading(true);
    try {
      await register(form.fullName, form.email, form.password, form.newsletter);
      navigate('/profile');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen font-poppins">
      <nav className="fixed top-0 left-0 right-0 bg-white shadow-soft z-50 py-4">
        <div className="max-w-6xl mx-auto px-5 flex justify-between items-center">
          <Link to="/" className="text-primary text-2xl font-bold no-underline">Motherly</Link>
          <Link to="/login" className="px-6 py-2 rounded-full border-2 border-primary text-primary font-medium no-underline text-sm hover:bg-primary hover:text-white transition-all">
            Already have an account?
          </Link>
        </div>
      </nav>

      <section className="pt-24 pb-16 min-h-screen bg-bg-light flex items-center">
        <div className="max-w-6xl mx-auto px-5 w-full">
          <div className="grid md:grid-cols-2 gap-0 rounded-3xl overflow-hidden shadow-softlg bg-white max-w-5xl mx-auto">
            {/* Image side */}
            <div className="relative hidden md:block">
              <img src="/pngtree-mother-love-her-child-s-vector-png-image_16266976.png" alt="Mother with baby" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent flex flex-col justify-end p-10">
                <h2 className="text-white text-3xl font-bold mb-2">Join Our Caring Community</h2>
                <p className="text-white/90">Get personalized support throughout your motherhood journey</p>
              </div>
            </div>

            {/* Form side */}
            <div className="flex flex-col justify-center p-8 md:p-12 overflow-y-auto max-h-screen">
              <h1 className="text-3xl font-bold text-gray-800 mb-2">Create Your Account</h1>
              <p className="text-gray-500 mb-6">Start your personalized motherhood journey today</p>

              {error && (
                <div className="mb-5 p-4 bg-red-50 border border-red-200 text-red-600 rounded-xl text-sm">{error}</div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-gray-700 font-medium text-sm mb-1">Full Name</label>
                  <input type="text" name="fullName" value={form.fullName} onChange={handleChange} required placeholder="Enter your full name"
                    className="w-full px-4 py-3 border border-border-color rounded-xl text-gray-800 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-sm" />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium text-sm mb-1">Email Address</label>
                  <input type="email" name="email" value={form.email} onChange={handleChange} required placeholder="your.email@example.com"
                    className="w-full px-4 py-3 border border-border-color rounded-xl text-gray-800 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-sm" />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium text-sm mb-1">Password</label>
                  <input type="password" name="password" value={form.password} onChange={handleChange} required placeholder="Create a strong password"
                    className="w-full px-4 py-3 border border-border-color rounded-xl text-gray-800 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-sm" />
                  <small className="text-gray-400 text-xs mt-1 block">At least 8 characters</small>
                </div>
                <div>
                  <label className="block text-gray-700 font-medium text-sm mb-1">Confirm Password</label>
                  <input type="password" name="confirmPassword" value={form.confirmPassword} onChange={handleChange} required placeholder="Confirm your password"
                    className="w-full px-4 py-3 border border-border-color rounded-xl text-gray-800 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-sm" />
                </div>
                <div className="space-y-2">
                  <label className="flex items-start gap-2 cursor-pointer text-sm text-gray-600">
                    <input type="checkbox" name="terms" checked={form.terms} onChange={handleChange} className="accent-primary w-4 h-4 mt-0.5" />
                    I agree to the <a href="#" className="text-primary no-underline hover:underline">Terms of Service</a> and <a href="#" className="text-primary no-underline hover:underline">Privacy Policy</a>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer text-sm text-gray-600">
                    <input type="checkbox" name="newsletter" checked={form.newsletter} onChange={handleChange} className="accent-primary w-4 h-4" />
                    Send me helpful tips and updates
                  </label>
                </div>

                <button type="submit" disabled={loading}
                  className="w-full py-3.5 rounded-full bg-gradient-to-br from-primary to-primary-dark text-white font-semibold hover:-translate-y-0.5 hover:shadow-softlg transition-all disabled:opacity-60 disabled:cursor-not-allowed">
                  {loading ? 'Creating Account...' : 'Create Account'}
                </button>

                <div className="relative flex items-center gap-3 my-3">
                  <div className="flex-1 h-px bg-border-color" />
                  <span className="text-gray-400 text-sm">or continue with</span>
                  <div className="flex-1 h-px bg-border-color" />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <button type="button" className="flex items-center justify-center gap-2 py-2.5 border border-border-color rounded-xl text-gray-700 text-sm font-medium hover:bg-gray-50 transition-all">
                    🔵 Google
                  </button>
                  <button type="button" className="flex items-center justify-center gap-2 py-2.5 border border-border-color rounded-xl text-gray-700 text-sm font-medium hover:bg-gray-50 transition-all">
                    📘 Facebook
                  </button>
                </div>
              </form>

              <p className="text-center mt-5 text-gray-500 text-sm">
                Already have an account? <Link to="/login" className="text-primary font-medium no-underline hover:underline">Sign In</Link>
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
