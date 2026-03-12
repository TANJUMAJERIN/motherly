import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/Navbar';
import { useAuth } from '../contexts/AuthContext';

const STEPS = [
  { label: 'Basic Info', step: 1 },
  { label: 'Health', step: 2 },
  { label: 'Preferences', step: 3 },
];

const symptoms = ['Morning Sickness','Fatigue','Back Pain','Sleep Issues','Anxiety/Stress','Mood Changes','Breastfeeding Challenges','Postpartum Recovery','Baby Sleep Issues','Feeding Concerns'];
const interests = ['Nutrition & Diet','Exercise & Fitness','Mental Health','Baby Development','Sleep Training','Breastfeeding Tips','Recipes & Meal Prep','Self-Care'];

export default function Profile() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    currentStage: '', dueDate: '', babyBirthday: '', babyCount: '0',
    selectedSymptoms: [], specificConcerns: '',
    selectedInterests: [], notifications: 'weekly', joinCommunity: true,
  });

  // Load existing profile
  useEffect(() => {
    axios.get('/api/profile').then(res => {
      if (res.data.profile) {
        const p = res.data.profile;
        setForm(prev => ({ ...prev, ...p, selectedSymptoms: p.symptoms || [], selectedInterests: p.interests || [] }));
      }
    }).catch(() => {});
  }, []);

  const set = (key, val) => setForm(prev => ({ ...prev, [key]: val }));

  const toggleArray = (key, val) => setForm(prev => {
    const arr = prev[key];
    return { ...prev, [key]: arr.includes(val) ? arr.filter(x => x !== val) : [...arr, val] };
  });

  const stageRequiresDate = stage => stage?.includes('pregnancy');
  const stageRequiresBirthday = stage => ['newborn','infant'].includes(stage) || stage?.includes('baby') || stage === 'toddler';

  const validateStep = () => {
    if (step === 1) {
      if (!form.currentStage) return setError('Please select your current stage'), false;
      if (stageRequiresDate(form.currentStage) && !form.dueDate) return setError('Please enter your due date'), false;
      if (stageRequiresBirthday(form.currentStage) && !form.babyBirthday) return setError('Please enter your baby\'s birthday'), false;
    }
    setError('');
    return true;
  };

  const nextStep = () => { if (validateStep()) setStep(s => s + 1); };
  const prevStep = () => { setError(''); setStep(s => s - 1); };

  const handleSubmit = async e => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      await axios.post('/api/profile', {
        ...form,
        symptoms: form.selectedSymptoms,
        interests: form.selectedInterests,
      });
      navigate('/dashboard');
    } catch {
      setError('Failed to save profile. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-bg-light font-poppins">
      <Navbar variant="dashboard" />

      <section className="pt-28 pb-16">
        <div className="max-w-2xl mx-auto px-5">

          {/* Header & progress */}
          <div className="text-center mb-10">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Set Up Your Profile</h1>
            <p className="text-gray-500 mb-8">Help us personalize your experience by sharing some information about your journey</p>
            <div className="flex items-center justify-center gap-2">
              {STEPS.map((s, i) => (
                <div key={s.step} className="flex items-center">
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold transition-all ${step >= s.step ? 'bg-primary text-white' : 'bg-white border-2 border-border-color text-gray-400'}`}>
                    {step > s.step ? '✓' : s.step}
                  </div>
                  {i < STEPS.length - 1 && <div className={`w-12 h-0.5 mx-1 transition-all ${step > s.step ? 'bg-primary' : 'bg-border-color'}`} />}
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-soft p-8 md:p-10">
            {error && <div className="mb-5 p-4 bg-red-50 border border-red-200 text-red-600 rounded-xl text-sm">{error}</div>}

            <form onSubmit={handleSubmit}>

              {/* ===== STEP 1 ===== */}
              {step === 1 && (
                <div>
                  <h2 className="text-2xl font-semibold text-gray-800 mb-6">Basic Information</h2>
                  <div className="space-y-5">
                    <div>
                      <label className="block text-gray-700 font-medium text-sm mb-1">What stage are you in?</label>
                      <select value={form.currentStage} onChange={e => set('currentStage', e.target.value)} required
                        className="w-full px-4 py-3 border border-border-color rounded-xl focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 text-sm text-gray-700">
                        <option value="">Select your stage</option>
                        <option value="trying">Trying to Conceive</option>
                        <option value="pregnancy-trimester1">Pregnancy - First Trimester (0-13 weeks)</option>
                        <option value="pregnancy-trimester2">Pregnancy - Second Trimester (14-27 weeks)</option>
                        <option value="pregnancy-trimester3">Pregnancy - Third Trimester (28-40 weeks)</option>
                        <option value="newborn">Newborn (0-3 months)</option>
                        <option value="infant">Infant (4-6 months)</option>
                        <option value="baby-7-9">Baby (7-9 months)</option>
                        <option value="baby-10-12">Baby (10-12 months)</option>
                        <option value="toddler">Toddler (1+ years)</option>
                      </select>
                    </div>

                    {stageRequiresDate(form.currentStage) && (
                      <div>
                        <label className="block text-gray-700 font-medium text-sm mb-1">Expected Due Date</label>
                        <input type="date" value={form.dueDate} onChange={e => set('dueDate', e.target.value)}
                          className="w-full px-4 py-3 border border-border-color rounded-xl focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 text-sm" />
                      </div>
                    )}

                    {stageRequiresBirthday(form.currentStage) && (
                      <div>
                        <label className="block text-gray-700 font-medium text-sm mb-1">Baby's Birthday</label>
                        <input type="date" value={form.babyBirthday} onChange={e => set('babyBirthday', e.target.value)}
                          className="w-full px-4 py-3 border border-border-color rounded-xl focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 text-sm" />
                      </div>
                    )}

                    <div>
                      <label className="block text-gray-700 font-medium text-sm mb-1">Number of Children</label>
                      <select value={form.babyCount} onChange={e => set('babyCount', e.target.value)}
                        className="w-full px-4 py-3 border border-border-color rounded-xl focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 text-sm text-gray-700">
                        <option value="0">First-time parent</option>
                        <option value="1">One child</option>
                        <option value="2">Two children</option>
                        <option value="3">Three children</option>
                        <option value="4+">Four or more</option>
                      </select>
                    </div>
                  </div>

                  <button type="button" onClick={nextStep} className="mt-8 px-8 py-3 rounded-full bg-gradient-to-br from-primary to-primary-dark text-white font-semibold hover:-translate-y-0.5 hover:shadow-softlg transition-all">
                    Next Step →
                  </button>
                </div>
              )}

              {/* ===== STEP 2 ===== */}
              {step === 2 && (
                <div>
                  <h2 className="text-2xl font-semibold text-gray-800 mb-1">Health & Symptoms</h2>
                  <p className="text-gray-500 text-sm mb-6">Help us understand your current health concerns (select all that apply)</p>
                  <div className="space-y-5">
                    <div>
                      <label className="block text-gray-700 font-medium text-sm mb-3">Current Symptoms or Concerns</label>
                      <div className="grid grid-cols-2 gap-2">
                        {symptoms.map(sym => (
                          <label key={sym} className="flex items-center gap-2 cursor-pointer text-sm text-gray-600 py-1">
                            <input type="checkbox" checked={form.selectedSymptoms.includes(sym)} onChange={() => toggleArray('selectedSymptoms', sym)} className="accent-primary w-4 h-4" />
                            {sym}
                          </label>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="block text-gray-700 font-medium text-sm mb-1">Any specific concerns or conditions?</label>
                      <textarea rows={4} value={form.specificConcerns} onChange={e => set('specificConcerns', e.target.value)}
                        placeholder="Share any specific health concerns, conditions, or questions you have..."
                        className="w-full px-4 py-3 border border-border-color rounded-xl focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 text-sm resize-none" />
                    </div>
                  </div>
                  <div className="flex gap-4 mt-8">
                    <button type="button" onClick={prevStep} className="px-7 py-3 rounded-full border-2 border-primary text-primary font-semibold hover:bg-primary hover:text-white transition-all">← Back</button>
                    <button type="button" onClick={nextStep} className="px-8 py-3 rounded-full bg-gradient-to-br from-primary to-primary-dark text-white font-semibold hover:-translate-y-0.5 hover:shadow-softlg transition-all">Next Step →</button>
                  </div>
                </div>
              )}

              {/* ===== STEP 3 ===== */}
              {step === 3 && (
                <div>
                  <h2 className="text-2xl font-semibold text-gray-800 mb-1">Your Interests & Preferences</h2>
                  <p className="text-gray-500 text-sm mb-6">Help us customize content for you</p>
                  <div className="space-y-5">
                    <div>
                      <label className="block text-gray-700 font-medium text-sm mb-3">Topics You're Interested In</label>
                      <div className="grid grid-cols-2 gap-2">
                        {interests.map(interest => (
                          <label key={interest} className="flex items-center gap-2 cursor-pointer text-sm text-gray-600 py-1">
                            <input type="checkbox" checked={form.selectedInterests.includes(interest)} onChange={() => toggleArray('selectedInterests', interest)} className="accent-primary w-4 h-4" />
                            {interest}
                          </label>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="block text-gray-700 font-medium text-sm mb-1">Email Notifications</label>
                      <select value={form.notifications} onChange={e => set('notifications', e.target.value)}
                        className="w-full px-4 py-3 border border-border-color rounded-xl focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 text-sm text-gray-700">
                        <option value="daily">Daily updates</option>
                        <option value="weekly">Weekly digest</option>
                        <option value="monthly">Monthly newsletter</option>
                        <option value="none">None</option>
                      </select>
                    </div>
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input type="checkbox" checked={form.joinCommunity} onChange={e => set('joinCommunity', e.target.checked)} className="accent-primary w-4 h-4" />
                      <div>
                        <span className="text-gray-700 font-medium text-sm block">Join the Community</span>
                        <span className="text-gray-400 text-xs">Connect with other mothers at your stage</span>
                      </div>
                    </label>
                  </div>
                  <div className="flex gap-4 mt-8">
                    <button type="button" onClick={prevStep} className="px-7 py-3 rounded-full border-2 border-primary text-primary font-semibold hover:bg-primary hover:text-white transition-all">← Back</button>
                    <button type="submit" disabled={saving} className="px-8 py-3 rounded-full bg-gradient-to-br from-primary to-primary-dark text-white font-semibold hover:-translate-y-0.5 hover:shadow-softlg transition-all disabled:opacity-60">
                      {saving ? 'Saving...' : 'Save Profile & Continue'}
                    </button>
                  </div>
                </div>
              )}

            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
