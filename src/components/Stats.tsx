'use client';

import { stats } from '@/data/stats';
import { motion } from 'framer-motion';

/**
 * PaletDepo – Hızlı İstatistikler
 * IStats = { title, icon, description }
 */
const Stats: React.FC = () => (
  <section
    id="stats"
    className="relative isolate overflow-hidden py-10 sm:py-14"
  >
    <h2 className="sr-only">PaletDepo’nun Başlıca Rakamları</h2>
    {/* arka plan grid */}
    <div
      className="pointer-events-none absolute inset-0 -z-10
                 bg-[url('/images/grid.svg')] opacity-20
                 bg-[length:40px_40px]
                 [mask-image:radial-gradient(ellipse_60%_60%_at_50%_40%,#000_60%,transparent)]"
    />

    <div className="max-w-7xl mx-auto px-5 grid gap-5 sm:gap-12 sm:grid-cols-3">
      {stats.map((item) => (
        <motion.div
          key={item.title}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .6 }}
          viewport={{ once: true }}
          className="flex items-center gap-4 text-left sm:flex-col sm:gap-2 sm:text-center"
        >
          <span className="shrink-0 flex items-center justify-center w-9 h-9">{item.icon}</span>
          <h3 className="shrink-0 w-28 sm:w-auto text-2xl sm:text-3xl font-bold text-foreground">{item.title}</h3>
          <p className="text-sm text-foreground/70 max-w-xs">{item.description}</p>
        </motion.div>
      ))}
    </div>
  </section>
);

export default Stats;