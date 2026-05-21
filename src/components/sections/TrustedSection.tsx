'use client';

import { motion } from 'framer-motion';

const companies = [
  { name: 'Google', logo: '🔍' },
  { name: 'Microsoft', logo: '⊞' },
  { name: 'Apple', logo: '🍎' },
  { name: 'Meta', logo: 'f' },
  { name: 'Amazon', logo: '🔶' },
  { name: 'Netflix', logo: '🎬' },
];

export const TrustedSection = () => {
  return (
    <section className="py-16 md:py-24 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-sm font-semibold text-cyan-400 uppercase tracking-widest mb-3">
            Trusted by industry leaders
          </p>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white">
            Join students from these companies
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center justify-center">
          {companies.map((company, index) => (
            <motion.div
              key={company.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 0.7, scale: 1 }}
              whileHover={{ opacity: 1, scale: 1.05 }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
              viewport={{ once: true }}
              className="glass-hover flex items-center justify-center py-6 px-4 rounded-xl cursor-pointer group"
            >
              <div className="text-center">
                <div className="text-3xl md:text-4xl mb-2 group-hover:scale-110 transition-transform">
                  {company.logo}
                </div>
                <p className="text-sm font-medium text-slate-300 group-hover:text-cyan-400 transition-colors">
                  {company.name}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
