import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

// ---------- Data ----------
const stages = [
  { icon: '🤰', title: 'Pregnancy', desc: 'Track your pregnancy week by week with expert guidance on nutrition, exercise, and prenatal care.', items: ['Weekly development updates','Nutrition & meal plans','Exercise routines','Medical checkup guides'] },
  { icon: '👶', title: 'Newborn (0-3 months)', desc: 'Navigate the first precious months with confidence through feeding, sleep, and bonding guidance.', items: ['Feeding support','Sleep schedules','Developmental milestones','Postpartum care'] },
  { icon: '🍼', title: 'Infant (4-6 months)', desc: 'Support your baby\'s growth with feeding transitions, play activities, and sleep training.', items: ['Starting solids','Play & activities','Sleep training','Vaccination schedules'] },
  { icon: '👧', title: 'Baby (7-12 months)', desc: 'Encourage exploration and development as your baby grows more independent and active.', items: ['Nutrition & feeding','Motor skills development','Babyproofing tips','Social development'] },
];

const resources = [
  { icon: '📅', title: 'Pregnancy Calendar', desc: 'Week-by-week pregnancy tracker with personalized updates' },
  { icon: '🍎', title: 'Nutrition Guide', desc: 'Meal plans and recipes for pregnancy and breastfeeding' },
  { icon: '😴', title: 'Sleep Training', desc: 'Evidence-based methods to help your baby sleep better' },
  { icon: '💉', title: 'Vaccination Schedule', desc: 'Complete immunization timeline with reminders' },
  { icon: '🎯', title: 'Milestone Tracker', desc: 'Monitor your baby\'s developmental progress' },
  { icon: '🧘', title: 'Wellness & Self-Care', desc: 'Mental health support and self-care tips for mothers' },
];

const articles = [
  { img: '/images.jpeg', category: 'Pregnancy', title: 'First Trimester Survival Guide', desc: 'Essential tips to navigate morning sickness, fatigue, and early pregnancy symptoms with confidence.' },
  { img: '/pngtree-mother-love-her-child-s-vector-png-image_16266976.png', category: 'Newborn Care', title: 'Breastfeeding Basics for New Moms', desc: 'A comprehensive guide to successful breastfeeding, including positions, latch techniques, and common challenges.' },
  { img: '/images.jpeg', category: 'Baby Care', title: 'Starting Solids: A Complete Guide', desc: 'Everything you need to know about introducing solid foods, from timing to first foods and recipes.' },
  { img: '/mother-day-cartoon-illustration-mother-hugging-her-daughter-vector.jpg', category: 'Development', title: 'Baby Development Milestones: 0-12 Months', desc: 'Track your baby\'s growth with our comprehensive milestone guide.' },
  { img: '/happy-mothers-day-wishes.png', category: 'Wellness', title: 'Postpartum Recovery & Self-Care', desc: 'Practical advice for physical and emotional recovery after childbirth.' },
  { img: '/pngtree-mother-love-her-child-s-vector-png-image_16266976.png', category: 'Sleep', title: 'Baby Sleep Solutions: Ages 0-12 Months', desc: 'Age-appropriate sleep strategies to help your baby and you get better rest.' },
];

const testimonials = [
  { quote: '"Motherly helped me through my entire pregnancy and first year. The week-by-week updates were so reassuring, and the community support was invaluable!"', name: 'Sarah Johnson', role: 'First-time mom' },
  { quote: '"The breastfeeding support and sleep training guides saved my sanity. I recommend Motherly to every new mom I meet!"', name: 'Emily Chen', role: 'Mom of two' },
  { quote: '"Having evidence-based information at my fingertips gave me confidence as a new mother. The milestone tracker helped me celebrate every achievement."', name: 'Priya Patel', role: 'New mom' },
];

const faqData = [
  { category: 'pregnancy', q: 'What should I eat during the first trimester?', a: 'Focus on foods rich in folic acid, iron, and calcium. Include leafy greens, lean proteins, whole grains, and dairy. Take prenatal vitamins daily. Eat small, frequent meals to manage nausea. Stay hydrated with 8-10 glasses of water daily.' },
  { category: 'pregnancy', q: 'Is it safe to exercise during pregnancy?', a: 'Yes! Regular moderate exercise is beneficial. Try walking, swimming, prenatal yoga, or stationary cycling. Avoid contact sports and activities with fall risk. Always consult your doctor before starting any exercise routine.' },
  { category: 'pregnancy', q: 'What are Braxton Hicks contractions?', a: 'These are "practice" contractions that can start in the second trimester. They\'re irregular, don\'t increase in intensity, and often stop when you change positions. True labor contractions are regular, increase in intensity, and don\'t stop with movement.' },
  { category: '0-3', q: 'How often should my newborn eat?', a: 'Newborns typically feed 8-12 times per day, or every 2-3 hours. Watch for hunger cues like rooting, sucking on hands, or fussiness. Feed on demand rather than on a strict schedule.' },
  { category: '0-3', q: 'Why does my baby cry so much?', a: 'Crying is normal communication for babies. Common reasons include hunger, dirty diaper, tiredness, need for comfort, or overstimulation. Try the 5 S\'s: swaddle, side position, shush, swing, and suck.' },
  { category: '0-3', q: 'When should my baby sleep through the night?', a: 'Most babies can sleep 6-8 hour stretches by 4-6 months, but every baby is different. Newborns need frequent nighttime feedings. Establish a consistent bedtime routine and ensure safe sleep practices.' },
  { category: '4-6', q: 'When can I start solid foods?', a: 'Most babies are ready around 6 months when they can sit up with support, show interest in food, and have lost the tongue-thrust reflex. Start with iron-fortified cereals, pureed vegetables, and fruits.' },
  { category: '4-6', q: 'How much should my 6-month-old sleep?', a: 'Six-month-olds typically need 14-15 hours total: 10-11 hours at night plus 2-3 naps (3-4 hours). Create a consistent sleep schedule and bedtime routine.' },
  { category: '7-9', q: 'Is my baby ready to crawl?', a: 'Babies typically crawl between 7-10 months. Signs of readiness include strong head control, pushing up on arms during tummy time, and rocking back and forth. Some babies skip crawling and go straight to walking!' },
  { category: '7-9', q: 'What finger foods are safe for my 8-month-old?', a: 'Try soft fruits (banana, avocado), cooked vegetables, scrambled eggs, small pasta, cheese cubes, and well-cooked ground meat. Foods should be soft enough to mash between fingers.' },
  { category: '10-12', q: 'When will my baby start walking?', a: 'Most babies take their first steps between 9-15 months. Before walking, they\'ll pull to stand, cruise along furniture, and stand independently. Every baby develops at their own pace.' },
  { category: '10-12', q: 'How many words should my 1-year-old say?', a: 'By 12 months, most babies say 1-3 words ("mama," "dada," "bye"). They understand much more than they can say. Continue talking, reading, and singing to encourage language development.' },
];

// ---------- Sub-components ----------
function FadeIn({ children, className = '' }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setVisible(true); }, { threshold: 0.1, rootMargin: '0px 0px -80px 0px' });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} className={`transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'} ${className}`}>
      {children}
    </div>
  );
}

function Counter({ target, suffix = '' }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;
        const timer = setInterval(() => {
          current += increment;
          if (current >= target) { setCount(target); clearInterval(timer); }
          else setCount(Math.floor(current));
        }, 16);
      }
    }, { threshold: 0.5 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [target]);
  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

// ---------- Main Home Component ----------
export default function Home() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [openFaq, setOpenFaq] = useState(null);
  const navigate = useNavigate();

  const filteredFaqs = activeFilter === 'all' ? faqData : faqData.filter(f => f.category === activeFilter);

  return (
    <div className="font-poppins text-gray-800 overflow-x-hidden">
      <Navbar variant="public" />

      {/* ===== HERO ===== */}
      <section id="home" className="pt-36 pb-20 bg-gradient-to-br from-bg-light to-white">
        <div className="max-w-6xl mx-auto px-5">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h1 className="text-5xl font-bold leading-tight text-gray-800 mb-4">Your Trusted Companion Through Motherhood</h1>
              <p className="text-gray-500 text-lg mb-8">Evidence-based guidance, expert support, and a caring community for every step of your journey from pregnancy through your baby's first year.</p>
              <div className="flex gap-4 flex-wrap mb-10">
                <button onClick={() => navigate('/signup')} className="px-10 py-4 rounded-full bg-gradient-to-br from-primary to-primary-dark text-white text-lg font-semibold hover:-translate-y-0.5 hover:shadow-softlg transition-all">
                  Get Started Free
                </button>
                <button onClick={() => document.getElementById('resources')?.scrollIntoView({ behavior: 'smooth' })} className="px-10 py-4 rounded-full border-2 border-primary text-primary text-lg font-semibold hover:bg-primary hover:text-white transition-all">
                  Explore Resources
                </button>
              </div>
              <div className="flex gap-12 mt-2">
                {[['50000','+','Happy Mothers'],['1000','+','Expert Articles'],['24','','Support Available']].map(([num, suf, label], i) => (
                  <div key={i}>
                    <h3 className="text-3xl font-bold text-primary">
                      {i < 2 ? <><Counter target={parseInt(num)} />{suf}</> : '24/7'}
                    </h3>
                    <p className="text-gray-500 text-sm m-0">{label}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img src="/pngtree-mother-love-her-child-s-vector-png-image_16266976.png" alt="Mother with baby" className="w-full max-h-[500px] object-contain rounded-2xl shadow-softlg" />
            </div>
          </div>
        </div>
      </section>

      {/* ===== STAGES ===== */}
      <section id="stages" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-5">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-semibold text-gray-800 mb-3">Every Stage of Your Journey</h2>
            <p className="text-gray-500 text-lg">Comprehensive guidance tailored to each phase of motherhood</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {stages.map((s, i) => (
              <FadeIn key={i}>
                <div className="bg-white border-2 border-border-color rounded-2xl p-8 hover:-translate-y-2.5 hover:shadow-softlg hover:border-primary transition-all h-full">
                  <div className="text-5xl mb-4">{s.icon}</div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">{s.title}</h3>
                  <p className="text-gray-500 text-sm mb-4">{s.desc}</p>
                  <ul className="list-none space-y-1 mb-5">
                    {s.items.map((item, j) => (
                      <li key={j} className="text-gray-500 text-sm pl-4 relative before:content-['✓'] before:absolute before:left-0 before:text-primary">{item}</li>
                    ))}
                  </ul>
                  <button className="text-primary font-medium bg-transparent border-none cursor-pointer hover:text-primary-dark transition-colors">Learn More →</button>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FEATURES ===== */}
      <section className="py-20 bg-bg-light">
        <div className="max-w-6xl mx-auto px-5">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-semibold text-gray-800 mb-3">Everything You Need in One Place</h2>
            <p className="text-gray-500 text-lg">Comprehensive tools and resources designed for modern mothers</p>
          </div>
          <div className="space-y-16">
            {[
              { img: '/mother-day-cartoon-illustration-mother-hugging-her-daughter-vector.jpg', title: 'Expert-Backed Information', desc: 'Access reliable, evidence-based content reviewed by pediatricians, lactation consultants, and child development specialists.', reverse: false },
              { img: '/happy-mothers-day-wishes.png', title: 'Personalized Tracking', desc: 'Track your pregnancy, baby\'s milestones, feeding schedules, diaper changes, and growth with intuitive tools.', reverse: true },
              { img: '/images.jpeg', title: 'Community Support', desc: 'Connect with other mothers at the same stage, share experiences, and build lasting friendships in a safe space.', reverse: false },
            ].map((f, i) => (
              <FadeIn key={i}>
                <div className={`grid md:grid-cols-2 gap-12 items-center ${f.reverse ? 'md:[&>:first-child]:order-2' : ''}`}>
                  <img src={f.img} alt={f.title} className="w-full rounded-2xl shadow-softlg object-cover max-h-72" />
                  <div>
                    <h3 className="text-2xl font-semibold text-gray-800 mb-3">{f.title}</h3>
                    <p className="text-gray-500 text-base leading-relaxed">{f.desc}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ===== RESOURCES ===== */}
      <section id="resources" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-5">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-semibold text-gray-800 mb-3">Essential Resources</h2>
            <p className="text-gray-500 text-lg">Tools and guides to support you every day</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {resources.map((r, i) => (
              <FadeIn key={i}>
                <div className="bg-bg-light rounded-2xl p-7 text-center hover:-translate-y-1.5 hover:shadow-softlg transition-all cursor-pointer border border-transparent hover:border-primary/20">
                  <div className="text-5xl mb-4">{r.icon}</div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">{r.title}</h3>
                  <p className="text-gray-500 text-sm m-0">{r.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ===== ARTICLES ===== */}
      <section id="articles" className="py-20 bg-bg-light">
        <div className="max-w-6xl mx-auto px-5">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-semibold text-gray-800 mb-3">Latest Articles & Guides</h2>
            <p className="text-gray-500 text-lg">Expert advice and practical tips for every stage</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7 mb-12">
            {articles.map((a, i) => (
              <FadeIn key={i}>
                <article className="bg-white rounded-2xl overflow-hidden shadow-soft hover:-translate-y-1 hover:shadow-softlg transition-all group">
                  <div className="overflow-hidden h-48">
                    <img src={a.img} alt={a.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  </div>
                  <div className="p-6">
                    <span className="inline-block bg-primary/10 text-primary text-xs font-semibold px-3 py-1 rounded-full mb-3">{a.category}</span>
                    <h3 className="text-base font-semibold text-gray-800 mb-2 leading-snug">{a.title}</h3>
                    <p className="text-gray-500 text-sm mb-4 line-clamp-2">{a.desc}</p>
                    <a href="#" className="text-primary font-medium text-sm no-underline hover:underline">Read More →</a>
                  </div>
                </article>
              </FadeIn>
            ))}
          </div>
          <div className="text-center">
            <button className="px-8 py-3 rounded-full border-2 border-primary text-primary font-medium hover:bg-primary hover:text-white transition-all">View All Articles</button>
          </div>
        </div>
      </section>

      {/* ===== COMMUNITY ===== */}
      <section id="community" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-5">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-semibold text-gray-800 mb-4">Join Our Supportive Community</h2>
              <p className="text-gray-500 text-base mb-8">Connect with thousands of mothers who understand your journey. Share experiences, ask questions, and build friendships that last.</p>
              <div className="space-y-5 mb-8">
                {[
                  { title: 'Safe & Supportive Space', desc: 'Judgment-free environment where every question matters' },
                  { title: 'Expert Moderation', desc: 'Healthcare professionals available for guidance' },
                  { title: '24/7 Access', desc: 'Support available whenever you need it' },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <span className="w-7 h-7 rounded-full bg-primary text-white flex items-center justify-center text-sm font-bold shrink-0 mt-0.5">✓</span>
                    <div>
                      <h4 className="text-base font-semibold text-gray-800 mb-0.5">{item.title}</h4>
                      <p className="text-gray-500 text-sm m-0">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <button onClick={() => navigate('/signup')} className="px-10 py-4 rounded-full bg-gradient-to-br from-primary to-primary-dark text-white text-lg font-semibold hover:-translate-y-0.5 hover:shadow-softlg transition-all">
                Join Community Free
              </button>
            </div>
            <div>
              <img src="/mother-day-cartoon-illustration-mother-hugging-her-daughter-vector.jpg" alt="Community" className="w-full rounded-2xl shadow-softlg" />
            </div>
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="py-20 bg-bg-light">
        <div className="max-w-6xl mx-auto px-5">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-semibold text-gray-800 mb-3">What Mothers Are Saying</h2>
            <p className="text-gray-500 text-lg">Real stories from our community</p>
          </div>
          <div className="grid md:grid-cols-3 gap-7">
            {testimonials.map((t, i) => (
              <FadeIn key={i}>
                <div className="bg-white rounded-2xl p-8 shadow-soft hover:shadow-softlg transition-all">
                  <p className="text-gray-500 text-sm leading-relaxed italic mb-6">{t.quote}</p>
                  <div className="flex items-center gap-4">
                    <div className="w-11 h-11 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-lg">
                      {t.name[0]}
                    </div>
                    <div>
                      <h4 className="text-gray-800 font-semibold text-sm">{t.name}</h4>
                      <p className="text-gray-400 text-xs m-0">{t.role}</p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FAQ ===== */}
      <section id="faq" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-5">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-semibold text-gray-800 mb-3">Frequently Asked Questions</h2>
            <p className="text-gray-500 text-lg">Find answers to common questions by baby age</p>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-3 justify-center mb-10">
            {[['all','All'],['pregnancy','Pregnancy'],['0-3','0-3 Months'],['4-6','4-6 Months'],['7-9','7-9 Months'],['10-12','10-12 Months']].map(([val, label]) => (
              <button key={val} onClick={() => setActiveFilter(val)}
                className={`px-5 py-2 rounded-full font-medium text-sm border-2 transition-all ${activeFilter === val ? 'bg-primary border-primary text-white' : 'bg-white border-border-color text-gray-600 hover:border-primary hover:text-primary'}`}>
                {label}
              </button>
            ))}
          </div>

          {/* FAQ items */}
          <div className="grid md:grid-cols-2 gap-4 max-w-4xl mx-auto">
            {filteredFaqs.map((faq, i) => (
              <div key={i} className="border border-border-color rounded-xl overflow-hidden hover:border-primary/40 transition-colors">
                <button className="w-full flex justify-between items-center p-5 text-left bg-white hover:bg-bg-light transition-colors"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                  <h4 className="text-gray-800 font-medium text-sm pr-4">{faq.q}</h4>
                  <span className="text-primary text-xl font-light shrink-0">{openFaq === i ? '−' : '+'}</span>
                </button>
                <div className={`faq-answer px-5 ${openFaq === i ? 'open' : ''}`}>
                  <p className="text-gray-500 text-sm py-4 border-t border-border-color m-0">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="py-20 bg-gradient-to-br from-primary to-primary-dark text-white text-center">
        <div className="max-w-3xl mx-auto px-5">
          <h2 className="text-4xl font-bold mb-4">Start Your Journey with Confidence</h2>
          <p className="text-white/80 text-lg mb-8">Join thousands of mothers who trust Motherly for expert guidance and support</p>
          <button onClick={() => navigate('/signup')} className="px-12 py-4 rounded-full bg-white text-primary font-bold text-lg hover:-translate-y-0.5 hover:shadow-lg transition-all">
            Get Started Free Today
          </button>
          <p className="text-white/60 text-sm mt-4">No credit card required • Instant access • Cancel anytime</p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
