'use client';

import { motion } from 'framer-motion';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqs = [
  {
    question: 'Do I need any prior experience to take these courses?',
    answer:
      'No! Our courses are designed for all skill levels, from complete beginners to advanced professionals. Each course clearly indicates the prerequisite knowledge required.',
  },
  {
    question: 'Is there a money-back guarantee?',
    answer:
      'Yes, we offer a 30-day money-back guarantee. If you\'re not satisfied with your purchase, you can request a full refund within 30 days of enrollment.',
  },
  {
    question: 'Can I download the course materials?',
    answer:
      'Yes! You can download course videos, materials, and resources for offline viewing. This is one of the benefits of lifetime course access.',
  },
  {
    question: 'How long does it take to complete a course?',
    answer:
      'Course duration varies by topic. Most courses range from 20 to 60 hours of content. You can complete them at your own pace, and there are no time limits.',
  },
  {
    question: 'Are the certificates recognized by employers?',
    answer:
      'Absolutely! Our certificates are recognized by major tech companies and are valued in the industry. You can add them to your LinkedIn profile and resume.',
  },
  {
    question: 'Is there technical support available?',
    answer:
      'Yes, we offer 24/7 technical support through our help center, email, and live chat. Our support team is always ready to assist you.',
  },
];

export const FAQSection = () => {
  return (
    <section className="py-20 md:py-32 bg-slate-950">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold text-cyan-400 uppercase tracking-widest mb-3">
            FAQ
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-slate-400">
            Everything you need to know about StreamLearn
          </p>
        </motion.div>

        {/* Accordion */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="space-y-4"
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.05,
                }}
                viewport={{ once: true }}
              >
                <AccordionItem
                  value={`item-${index}`}
                  className="glass-hover border-none rounded-lg px-6"
                >
                  <AccordionTrigger className="text-left font-display font-bold text-white hover:text-cyan-400 transition-colors py-4">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-slate-400 pb-4">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-slate-400 mb-4">
            Still have questions? {'  '}
            <a href="#" className="text-cyan-400 hover:text-cyan-300 font-semibold">
              Contact us
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
};
