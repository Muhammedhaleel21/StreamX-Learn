'use client';

import { motion } from 'framer-motion';
import { CheckCircle, Play, Users, Award } from 'lucide-react';

const features = [
  {
    icon: Play,
    title: 'Interactive Video Lessons',
    description:
      'High-quality video content with playback controls, transcripts, and adjustable speed',
  },
  {
    icon: Users,
    title: 'Live Q&A Sessions',
    description:
      'Connect with instructors and fellow students in real-time learning sessions',
  },
  {
    icon: Award,
    title: 'Projects & Assignments',
    description:
      'Apply what you learn with hands-on projects reviewed by industry professionals',
  },
  {
    icon: CheckCircle,
    title: 'Progress Tracking',
    description:
      'Monitor your learning journey with detailed progress reports and milestone badges',
  },
];

export const LearningExperience = () => {
  return (
    <section className="py-20 md:py-32 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <p className="text-sm font-semibold text-cyan-400 uppercase tracking-widest mb-3">
                Learning Experience
              </p>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
                Learn the way that works for you
              </h2>
              <p className="text-lg text-slate-400">
                StreamLearn combines interactive video lessons, live sessions, and
                hands-on projects to create an engaging learning experience that
                actually works.
              </p>
            </div>

            {/* Features List */}
            <div className="space-y-4">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.4,
                      delay: index * 0.1,
                    }}
                    viewport={{ once: true }}
                    className="flex gap-4"
                  >
                    <div className="flex-shrink-0">
                      <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-purple-500 rounded-lg flex items-center justify-center">
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-white mb-1">
                        {feature.title}
                      </h3>
                      <p className="text-slate-400 text-sm">
                        {feature.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Right Side - Visual */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="glass rounded-2xl p-8 relative overflow-hidden">
              {/* Animated Background */}
              <motion.div
                animate={{
                  scale: [1, 1.05, 1],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                }}
                className="absolute inset-0 bg-gradient-to-br from-cyan-400/10 to-purple-500/10"
              />

              {/* Content */}
              <div className="relative z-10 space-y-6">
                {/* Video Placeholder */}
                <div className="bg-gradient-to-br from-slate-700 to-slate-800 rounded-xl h-48 flex items-center justify-center relative group cursor-pointer">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="w-16 h-16 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full flex items-center justify-center shadow-lg shadow-cyan-500/30 group-hover:shadow-cyan-500/50 transition-all"
                  >
                    <Play className="w-8 h-8 text-white fill-white ml-1" />
                  </motion.div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/5 backdrop-blur-sm rounded-lg p-4 text-center">
                    <p className="text-2xl font-bold text-cyan-400">4.8★</p>
                    <p className="text-xs text-slate-400 mt-1">Course Rating</p>
                  </div>
                  <div className="bg-white/5 backdrop-blur-sm rounded-lg p-4 text-center">
                    <p className="text-2xl font-bold text-purple-400">92%</p>
                    <p className="text-xs text-slate-400 mt-1">Completion</p>
                  </div>
                </div>

                {/* Features Grid */}
                <div className="grid grid-cols-2 gap-3">
                  {[
                    '📚 HD Video',
                    '📝 Transcripts',
                    '📊 Analytics',
                    '🏆 Certificates',
                  ].map((feature, i) => (
                    <div
                      key={i}
                      className="bg-white/5 rounded-lg py-3 text-center text-sm font-medium text-slate-300"
                    >
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
