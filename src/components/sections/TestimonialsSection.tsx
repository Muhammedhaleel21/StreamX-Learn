'use client';

import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Alex Chen',
    role: 'Software Engineer at Google',
    content:
      'StreamLearn helped me transition from a different career path to tech. The comprehensive courses and supportive community made all the difference in my journey.',
    rating: 5,
    avatar: '👨‍💼',
  },
  {
    name: 'Sarah Martinez',
    role: 'UX Designer at Meta',
    content:
      'The UI/UX course was phenomenal. The instructors broke down complex concepts beautifully, and I was able to apply what I learned immediately in my work.',
    rating: 5,
    avatar: '👩‍💻',
  },
  {
    name: 'James Wilson',
    role: 'Data Scientist at Amazon',
    content:
      'The machine learning curriculum is world-class. I appreciated the blend of theory and practical projects that prepared me for real-world challenges.',
    rating: 5,
    avatar: '👨‍🔬',
  },
  {
    name: 'Emily Johnson',
    role: 'Full Stack Developer at Microsoft',
    content:
      'StreamLearn courses are engaging and well-structured. The lifetime access to materials is invaluable as I continue to grow in my tech career.',
    rating: 5,
    avatar: '👩‍🔧',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const testimonialVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6 },
  },
};

export const TestimonialsSection = () => {
  return (
    <section className="py-20 md:py-32 bg-slate-950">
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
            Student Success Stories
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-4">
            Loved by learners worldwide
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            See what students are saying about their StreamLearn experience
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              variants={testimonialVariants}
              className="card-gradient p-8 rounded-2xl group hover:border-cyan-400/50 transition-all duration-300"
            >
              {/* Quote */}
              <div className="text-4xl text-cyan-400/20 mb-4">"</div>

              {/* Content */}
              <p className="text-slate-300 mb-6 leading-relaxed">
                {testimonial.content}
              </p>

              {/* Rating */}
              <div className="flex gap-1 mb-6">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>

              {/* Author */}
              <div className="flex items-center gap-4 pt-6 border-t border-slate-700">
                <div className="text-3xl">{testimonial.avatar}</div>
                <div>
                  <p className="font-display font-bold text-white">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-slate-400">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
