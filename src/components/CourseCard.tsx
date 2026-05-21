"use client";
import { motion } from "framer-motion";
import { Star, Clock, Users, BookOpen } from "lucide-react";
import Link from "next/link";
import { Course } from "@/types";

export default function CourseCard({ course }: { course: Course }) {
  const badgeColor =
    course.badge === "Bestseller"
      ? "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
      : course.badge === "Hot"
      ? "bg-red-500/20 text-red-400 border-red-500/30"
      : "bg-green-500/20 text-green-400 border-green-500/30";

  const diffColor =
    course.difficulty === "Beginner"
      ? "text-green-400"
      : course.difficulty === "Intermediate"
      ? "text-yellow-400"
      : "text-red-400";

  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.01 }}
      transition={{ duration: 0.25 }}
      className="group bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-blue-500/40 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300"
    >
      <Link href={`/courses/${course.id}`}>
        <div className="relative overflow-hidden h-44">
          <img
            src={course.image}
            alt={course.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          {course.badge && (
            <span className={`absolute top-3 left-3 text-xs font-semibold px-2.5 py-1 rounded-full border ${badgeColor}`}>
              {course.badge}
            </span>
          )}
          <span className={`absolute top-3 right-3 text-xs font-semibold ${diffColor} bg-black/50 px-2.5 py-1 rounded-full`}>
            {course.difficulty}
          </span>
        </div>
        <div className="p-5">
          <span className="text-xs text-blue-400 font-medium uppercase tracking-wide">{course.category}</span>
          <h3 className="text-white font-semibold text-sm mt-1 mb-2 line-clamp-2 leading-snug group-hover:text-blue-300 transition-colors">
            {course.title}
          </h3>
          <p className="text-gray-400 text-xs mb-3">{course.instructor}</p>
          <div className="flex items-center gap-1 mb-3">
            <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
            <span className="text-yellow-400 text-xs font-bold">{course.rating}</span>
            <span className="text-gray-500 text-xs">({course.reviews.toLocaleString()})</span>
          </div>
          <div className="flex items-center gap-3 text-gray-400 text-xs mb-4">
            <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{course.duration}</span>
            <span className="flex items-center gap-1"><BookOpen className="w-3 h-3" />{course.lessons} lessons</span>
            <span className="flex items-center gap-1"><Users className="w-3 h-3" />{(course.students / 1000).toFixed(0)}k</span>
          </div>
          <div className="flex items-center justify-between pt-3 border-t border-white/10">
            <div className="flex items-baseline gap-2">
              <span className="text-white font-bold text-lg">${course.price}</span>
              <span className="text-gray-500 text-sm line-through">${course.originalPrice}</span>
            </div>
            <span className="text-green-400 text-xs font-semibold">
              {Math.round((1 - course.price / course.originalPrice) * 100)}% off
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
