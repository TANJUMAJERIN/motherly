import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useAuth } from '../contexts/AuthContext';

const stageMap = {
  trying: 'Trying to Conceive',
  'pregnancy-trimester1': 'First Trimester',
  'pregnancy-trimester2': 'Second Trimester',
  'pregnancy-trimester3': 'Third Trimester',
  newborn: 'Newborn Phase',
  infant: 'Infant Phase',
  'baby-7-9': 'Baby (7-9 months)',
  'baby-10-12': 'Baby (10-12 months)',
  toddler: 'Toddler',
};

const stageDescriptions = {
  trying: 'Prepare your body and mind for conception with our expert guidance.',
  'pregnancy-trimester1': 'The most crucial first 13 weeks — track every milestone.',
  'pregnancy-trimester2': 'Your bump is growing! Stay active and nourished.',
  'pregnancy-trimester3': 'The final stretch — prepare for your baby\'s arrival.',
  newborn: 'The beautiful chaos of the first 3 months begins.',
  infant: 'Your baby is growing fast — milestones around every corner.',
  'baby-7-9': 'Crawling, babbling, and exploring everything!',
  'baby-10-12': 'Steps toward that first birthday and first words.',
  toddler: 'A curious little human is on the move!',
};

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    axios.get('/api/profile')
      .then(res => setProfile(res.data.profile))
      .catch(() => {});
  }, []);

  const stageKey = profile?.currentStage;

  return (
    <div className="font-poppins text-gray-800 min-h-screen flex flex-col">
      <Navbar variant="dashboard" />

      <main className="flex-1 pt-28 pb-16 bg-bg-light">
        <div className="max-w-6xl mx-auto px-5">
          <div className="mb-10">
            <h1 className="text-4xl font-bold text-gray-800 mb-2">Your Motherhood Dashboard</h1>
            <p className="text-gray-500">Personalized resources and tracking for your journey</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

            {/* Quick Actions */}
            <div className="bg-white rounded-2xl p-7 shadow-soft lg:col-span-2">
              <h3 className="text-lg font-semibold text-gray-800 mb-5">Quick Actions</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { icon: '💬', title: 'Ask AI Assistant', desc: 'Get instant answers', to: '/chatbot' },
                  { icon: '📚', title: 'Browse Articles', desc: 'Expert guidance', to: '/#articles' },
                  { icon: '❓', title: 'View FAQs', desc: 'Common questions', to: '/#faq' },
                  { icon: '⚙️', title: 'Update Profile', desc: 'Manage settings', to: '/profile' },
                ].map((a, i) => (
                  <Link key={i} to={a.to} className="flex items-center gap-4 p-4 rounded-xl border border-border-color hover:border-primary hover:bg-bg-light transition-all no-underline group">
                    <span className="text-3xl">{a.icon}</span>
                    <div>
                      <h4 className="text-sm font-semibold text-gray-800 group-hover:text-primary transition-colors">{a.title}</h4>
                      <p className="text-xs text-gray-400 m-0">{a.desc}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Journey stage */}
            <div className="bg-white rounded-2xl p-7 shadow-soft flex flex-col items-center text-center">
              <h3 className="text-lg font-semibold text-gray-800 mb-4 self-start">Your Journey</h3>
              <div className="text-6xl mb-3">🤰</div>
              <h4 className="text-primary font-bold text-lg mb-2">{stageMap[stageKey] || 'Set up your profile'}</h4>
              <p className="text-gray-500 text-sm mb-5">{stageDescriptions[stageKey] || 'Tell us your stage to get personalized content.'}</p>
              <button onClick={() => navigate('/profile')} className="px-6 py-2.5 rounded-full bg-gradient-to-br from-primary to-primary-dark text-white font-medium text-sm hover:-translate-y-0.5 hover:shadow-softlg transition-all">
                Update Information
              </button>
            </div>

            {/* Today's Tips */}
            <div className="bg-white rounded-2xl p-7 shadow-soft">
              <h3 className="text-lg font-semibold text-gray-800 mb-5">Today's Tips</h3>
              <div className="space-y-4">
                {[
                  { icon: '💡', text: 'Stay hydrated — aim for 8-10 glasses of water daily' },
                  { icon: '🧘', text: 'Take 10 minutes today for self-care and relaxation' },
                  { icon: '📖', text: 'Read to your baby — it helps with bonding and development' },
                ].map((tip, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <span className="text-xl shrink-0">{tip.icon}</span>
                    <p className="text-gray-600 text-sm m-0">{tip.text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommended */}
            <div className="bg-white rounded-2xl p-7 shadow-soft">
              <h3 className="text-lg font-semibold text-gray-800 mb-5">Recommended for You</h3>
              <div className="space-y-3">
                {[
                  { icon: '📄', title: 'Nutrition Guide', sub: 'Based on your stage' },
                  { icon: '📊', title: 'Milestone Tracker', sub: 'Track development' },
                  { icon: '🤱', title: 'Feeding Schedule', sub: 'Age-appropriate guide' },
                ].map((r, i) => (
                  <a key={i} href="#" className="flex items-center gap-4 p-3 rounded-xl hover:bg-bg-light transition-all no-underline group">
                    <span className="text-2xl">{r.icon}</span>
                    <div>
                      <h5 className="text-sm font-medium text-gray-800 group-hover:text-primary transition-colors m-0">{r.title}</h5>
                      <small className="text-gray-400 text-xs">{r.sub}</small>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Community */}
            <div className="bg-gradient-to-br from-primary to-primary-dark rounded-2xl p-7 text-white">
              <h3 className="text-lg font-semibold mb-3">Community Highlights</h3>
              <p className="text-white/80 text-sm mb-5">Connect with other mothers at your stage</p>
              <div className="flex gap-6 mb-6">
                {[['50K+','Active Members'],['1K+','Daily Posts']].map(([num, label]) => (
                  <div key={label}>
                    <h4 className="text-2xl font-bold m-0">{num}</h4>
                    <p className="text-white/70 text-xs m-0">{label}</p>
                  </div>
                ))}
              </div>
              <button onClick={() => navigate('/#community')} className="px-6 py-2.5 rounded-full bg-white text-primary font-semibold text-sm hover:-translate-y-0.5 transition-all">
                Join Discussions
              </button>
            </div>

          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
