import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';

const PROCESS_STEPS = [
  { num: '01', title: 'Sourced', desc: 'Hand-picked every morning from certified organic local farms.' },
  { num: '02', title: 'Quality Checked', desc: 'Washed, sorted, and inspected for peak freshness and ripeness.' },
  { num: '03', title: 'Eco Packed', desc: 'Sealed in breathable, recyclable crates to preserve crisp nutrients.' },
  { num: '04', title: 'Fast Delivery', desc: 'Dispatched straight to your kitchen in under 30 minutes.' },
];

export default function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) root.classList.add('dark');
    else root.classList.remove('dark');
  }, [darkMode]);

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-50 transition-colors duration-300">
      <Navbar darkMode={darkMode} onToggleTheme={() => setDarkMode((d) => !d)} />

      <main className="flex-1">
        <Hero />

        {/* About Section (smooth scroll anchor) */}
        <section
          id="about"
          className="py-16 sm:py-20 bg-orange-50/60 dark:bg-slate-900/60 border-y border-orange-100 dark:border-slate-800"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: '100% Certified Organic', text: 'Zero synthetic pesticides or waxes — pure soil-grown flavor.' },
              { title: 'Direct From Growers', text: 'Fair pricing for local farmers and unbeatable freshness for you.' },
              { title: 'Always Fresh Promise', text: 'Instant replacement or refund if any item is less than crisp.' },
            ].map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 1, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="p-7 rounded-2xl bg-white dark:bg-slate-900 border border-orange-100 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow"
              >
                <span className="w-10 h-10 rounded-xl bg-orange-100 dark:bg-orange-500/20 text-[#F97316] font-extrabold grid place-items-center mb-4">
                  ✓
                </span>
                <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Process Section (smooth scroll anchor) */}
        <section id="process" className="py-16 sm:py-24 bg-white dark:bg-slate-950">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="inline-block px-3.5 py-1 rounded-full bg-orange-100 dark:bg-orange-500/15 text-[#F97316] text-xs font-bold uppercase tracking-wider">
                Our Process
              </span>
              <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold">
                Farm to Table in <span className="text-[#F97316]">4 Simple Steps</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {PROCESS_STEPS.map((step, idx) => (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 1, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900"
                >
                  <span className="text-3xl font-extrabold text-[#F97316]">{step.num}</span>
                  <h3 className="mt-3 text-lg font-bold">{step.title}</h3>
                  <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">{step.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Contact / Footer Section */}
      <footer
        id="contact"
        className="bg-slate-900 text-slate-200 border-t border-slate-800 py-12"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-extrabold text-white">
              Gr<span className="text-[#F97316]">o</span>cify Website
            </h3>
            <p className="text-sm text-slate-400 mt-1">
              Questions? Reach us at hello@grocify-demo.example
            </p>
          </div>
          <p className="text-sm text-slate-400 text-center sm:text-right">
            Tutedude React.js Assignment 9 &bull; Kumar Neelabh
          </p>
        </div>
      </footer>
    </div>
  );
}
