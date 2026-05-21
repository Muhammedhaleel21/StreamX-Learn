'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const CTASection = () => {
  return (
    <section className="py-20 md:py-32 bg-slate-950 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            rotate: [0, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
          }}
          className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-br from-cyan-500 to-purple-500 rounded-full blur-3xl opacity-20"
        />
        <motion.div
          animate={{
            rotate: [360, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
          }}
          className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full blur-3xl opacity-20"
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          {/* Badge */}
          <motion.div className="flex justify-center">
            <div className="glass px-4 py-2 rounded-full flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span className="text-sm font-medium text-cyan-400">
                Limited time offer - 50% off!
              </span>
            </div>
          </motion.div>

          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h2 className="text-5xl sm:text-6xl lg:text-7xl font-display font-bold leading-tight">
              Ready to start
              <br />
              <span className="gradient-text">your learning journey?</span>
            </h2>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              Join thousands of students transforming their careers with StreamLearn. Start learning today with no credit card required.
            </p>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4"
          >
            <Button
              size="lg"
              className="bg-gradient-to-r from-cyan-400 to-purple-500 text-white hover:from-cyan-500 hover:to-purple-600 shadow-lg shadow-cyan-500/30 text-base px-8"
            >
              Get Started Now
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-cyan-400/50 text-cyan-400 hover:bg-cyan-400/10 text-base px-8"
            >
              Schedule a Demo
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row items-center justify-center gap-8 pt-8 border-t border-slate-700"
          >
            <div className="text-center">
              <p className="text-2xl font-bold text-cyan-400">500K+</p>
              <p className="text-sm text-slate-400">Active learners</p>
            </div>
            <div className="hidden sm:block w-px h-12 bg-slate-700" />
            <div className="text-center">
              <p className="text-2xl font-bold text-cyan-400">4.8★</p>
              <p className="text-sm text-slate-400">Average rating</p>
            </div>
            <div className="hidden sm:block w-px h-12 bg-slate-700" />
            <div className="text-center">
              <p className="text-2xl font-bold text-cyan-400">2K+</p>
              <p className="text-sm text-slate-400">Expert instructors</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
