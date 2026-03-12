export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white pt-16 pb-8">
      <div className="max-w-6xl mx-auto px-5">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
          <div>
            <h3 className="text-primary text-2xl font-bold mb-4">Motherly</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-5">
              Your trusted companion through pregnancy and your baby's first year. Evidence-based guidance, expert support, and a caring community.
            </p>
            <div className="flex gap-4 text-2xl">
              <a href="#" aria-label="Facebook" className="hover:scale-110 transition-transform cursor-pointer">📘</a>
              <a href="#" aria-label="Instagram" className="hover:scale-110 transition-transform cursor-pointer">📷</a>
              <a href="#" aria-label="Twitter" className="hover:scale-110 transition-transform cursor-pointer">🐦</a>
              <a href="#" aria-label="Pinterest" className="hover:scale-110 transition-transform cursor-pointer">📌</a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-base">Resources</h4>
            <ul className="list-none space-y-2">
              {['Pregnancy Guide','Newborn Care','Baby Development','Sleep Training','Nutrition Guide'].map(item => (
                <li key={item}><a href="#" className="text-gray-400 hover:text-primary transition-colors text-sm no-underline">{item}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-base">Community</h4>
            <ul className="list-none space-y-2">
              {['Join Community','Discussion Forums','Expert Q&A','Success Stories','Events'].map(item => (
                <li key={item}><a href="#" className="text-gray-400 hover:text-primary transition-colors text-sm no-underline">{item}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-base">Company</h4>
            <ul className="list-none space-y-2">
              {['About Us','Our Experts','Contact','Privacy Policy','Terms of Service'].map(item => (
                <li key={item}><a href="#" className="text-gray-400 hover:text-primary transition-colors text-sm no-underline">{item}</a></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-6 text-center">
          <p className="text-gray-500 text-sm">© 2026 Motherly. All rights reserved. Made with ❤️ for mothers everywhere.</p>
        </div>
      </div>
    </footer>
  );
}
