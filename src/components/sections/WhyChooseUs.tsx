'use client';

import { motion } from 'framer-motion';
import {
  Zap,
  Award,
  Users,
  BookOpen,
  Globe,
  TrendingUp,
} from 'lucide-react';

const features = [
  {
    icon: Zap,
    title: 'Learn at Your Own Pace',
    description:
      'Study whenever and wherever you want. Access your courses anytime with lifetime access to course materials.',
  },
  {
    icon: Award,
    title: 'Industry-Recognized Certificates',
    description:
      'Earn valuable certificates upon course completion and boost your professional profile.',
  },
  {
    icon: Users,
    title: 'Expert Instructors',
    description:
      'Learn from industry professionals and subject matter experts with real-world experience.',
  },
  {
    icon: BookOpen,
    title: 'Comprehensive Curriculum',
    description:
      'From beginner to advanced, our courses cover everything you need to master new skills.',
  },
  {
    icon: Globe,
    title: 'Global Community',
    description:
      'Connect with learners worldwide, collaborate on projects, and build your professional network.',
  },
  {
    icon: TrendingUp,
    title: 'Career Support',
    description:
      'Get guidance on career paths, interview preparation, and job opportunities in your field.',
  },
];

const featureVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (custom: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay: custom * 0.1,
    },
  }),
};

export const WhyChooseUs = () => {
  return (
    <section id="features" className="py-20 md:py-32 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold text-cyan-400 uppercase tracking-widest mb-3">
            Why Choose StreamLearn
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-4">
            Transform your future
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Discover why millions of students choose StreamLearn for their learning journey
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                custom={index}
                variants={featureVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="glass-hover group p-8 rounded-2xl"
              >
                {/* Icon */}
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-purple-500 rounded-lg flex items-center justify-center mb-4 group-hover:shadow-lg group-hover:shadow-cyan-500/30 transition-all"
                >
                  <Icon className="w-6 h-6 text-white" />
                </motion.div>

                {/* Title */}
                <h3 className="text-xl font-display font-bold text-white mb-3">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-slate-400 leading-relaxed">
                  {feature.description}
                </p>

                {/* Hover Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-purple-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
