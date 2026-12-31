import { motion } from 'framer-motion';
import basketImg from '../assets/basket.png';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-white dark:bg-slate-950 pt-10 pb-16 sm:pt-14 sm:pb-24"
    >
      {/* Subtle decorative warm glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-orange-200/40 dark:bg-orange-500/10 blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 items-center gap-12 lg:gap-8">
        {/* Left Column: Content */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="text-center lg:text-left"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-100 dark:bg-orange-500/15 text-[#F97316] text-xs sm:text-sm font-bold tracking-wide mb-5">
            Export Best Quality…
          </span>

          <h1 className="text-4xl sm:text-5xl xl:text-6xl font-extrabold leading-[1.12] tracking-tight text-slate-900 dark:text-white">
            Tasty Organic{' '}
            <span className="text-[#F97316]">Fruits</span> &amp;{' '}
            <span className="text-[#F97316]">Veggies</span> In Your City
          </h1>

          <p className="mt-5 text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-xl mx-auto lg:mx-0 leading-relaxed">
            Bred for a high content of beneficial nutrients. Every harvest is farm-fresh,
            pesticide-free, and delivered straight to your doorstep in under 30 minutes.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-4">
            <motion.a
              href="#process"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-orange-400 to-[#F97316] text-white font-bold text-base shadow-lg shadow-orange-500/30 hover:from-orange-500 hover:to-orange-600 transition-all"
            >
              Shop Now
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </motion.a>

            <a
              href="#about"
              className="inline-flex items-center px-6 py-3.5 rounded-xl border-2 border-slate-200 dark:border-slate-700 font-semibold text-slate-700 dark:text-slate-200 hover:border-[#F97316] hover:text-[#F97316] transition-colors"
            >
              Explore Quality
            </a>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-4 max-w-md mx-auto lg:mx-0 pt-6 border-t border-slate-100 dark:border-slate-800">
            <div>
              <strong className="block text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                100%
              </strong>
              <span className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                Organic Fresh
              </span>
            </div>
            <div>
              <strong className="block text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                30m
              </strong>
              <span className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                Fast Delivery
              </span>
            </div>
            <div>
              <strong className="block text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                15K+
              </strong>
              <span className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                Happy Homes
              </span>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Floating Basket Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.12, ease: 'easeOut' }}
          className="relative flex items-center justify-center"
        >
          <div className="relative w-full max-w-lg lg:max-w-xl mx-auto">
            <img
              src={basketImg}
              alt="Fresh basket overflowing with organic fruits and vegetables"
              className="w-full h-auto object-contain rounded-3xl basket-float dark:bg-white dark:p-3 dark:shadow-2xl"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
