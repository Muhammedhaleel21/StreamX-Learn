'use client';

import { motion } from 'framer-motion';
import { Star, Users, Clock, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const courses = [
  {
    id: 1,
    title: 'The Complete Web Development Bootcamp',
    instructor: 'Sarah Johnson',
    rating: 4.9,
    students: 125000,
    duration: '40 hours',
    price: '$49.99',
    category: 'Web Development',
    image: '🌐',
  },
  {
    id: 2,
    title: 'Master Machine Learning & AI',
    instructor: 'Dr. Alex Chen',
    rating: 4.8,
    students: 98000,
    duration: '55 hours',
    price: '$59.99',
    category: 'AI & ML',
    image: '🤖',
  },
  {
    id: 3,
    title: 'UI/UX Design Fundamentals',
    instructor: 'Emma Wilson',
    rating: 4.7,
    students: 87000,
    duration: '30 hours',
    price: '$39.99',
    category: 'Design',
    image: '🎨',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
    },
  },
};

const courseVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

export const FeaturedCourses = () => {
  return (
    <section id="courses" className="py-20 md:py-32 bg-slate-950">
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
            Featured Courses
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-4">
            Learn from the best
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Explore our most popular courses designed by industry experts
          </p>
        </motion.div>

        {/* Courses Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {courses.map((course) => (
            <motion.div
              key={course.id}
              variants={courseVariants}
              className="card-gradient group cursor-pointer overflow-hidden hover:border-cyan-400/50 transition-all duration-300"
            >
              {/* Image */}
              <div className="h-48 bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center text-6xl relative overflow-hidden">
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                >
                  {course.image}
                </motion.div>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Category Badge */}
                <div className="inline-block mb-3">
                  <span className="text-xs font-semibold text-cyan-400 bg-cyan-400/10 px-3 py-1 rounded-full">
                    {course.category}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-display font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                  {course.title}
                </h3>

                {/* Instructor */}
                <p className="text-sm text-slate-400 mb-4">
                  by <span className="text-cyan-400">{course.instructor}</span>
                </p>

                {/* Stats */}
                <div className="flex items-center gap-4 mb-6 pb-6 border-b border-slate-700">
                  {/* Rating */}
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-semibold text-white">{course.rating}</span>
                  </div>

                  {/* Students */}
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4 text-slate-400" />
                    <span className="text-sm text-slate-400">
                      {(course.students / 1000).toFixed(0)}K
                    </span>
                  </div>

                  {/* Duration */}
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4 text-slate-400" />
                    <span className="text-sm text-slate-400">{course.duration}</span>
                  </div>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-2xl font-bold text-white">{course.price}</span>
                  </div>
                  <motion.button
                    whileHover={{ x: 5 }}
                    className="p-2 bg-cyan-400/20 hover:bg-cyan-400/30 rounded-lg transition-colors"
                  >
                    <ArrowRight className="w-5 h-5 text-cyan-400" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Button
            size="lg"
            variant="outline"
            className="border-cyan-400/50 text-cyan-400 hover:bg-cyan-400/10"
          >
            Explore All Courses
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
};
