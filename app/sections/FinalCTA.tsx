'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Zap, Calendar, MessageSquare, Mail } from 'lucide-react';
import ParticleBackground from '@/components/ParticleBackground';

export default function FinalCTA() {
  return (
    <section id="demo" className="relative py-24 lg:py-32 bg-vexa-charcoal overflow-hidden">
      <ParticleBackground />
      <div className="absolute inset-0 bg-gradient-radial from-vexa-orange/15 via-vexa-orange/5 to-transparent pointer-events-none" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-vexa-orange/10 border border-vexa-orange/20 rounded-full mb-8">
            <Zap className="w-4 h-4 text-vexa-orange" />
            <span className="text-sm font-medium text-vexa-orange">14-Day Free Trial • No Credit Card Required</span>
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            Ready to Meet Your{' '}
            <span className="gradient-text">New Coworker?</span>
          </h2>

          <p className="text-lg lg:text-xl text-vexa-gray-light max-w-2xl mx-auto mb-10">
            Join agencies that have reclaimed 35+ hours per week. VEXA is ready to work — connect your systems and watch the magic happen.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <motion.a
              href="#"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-white bg-vexa-orange hover:bg-vexa-orange-light rounded-xl transition-colors shadow-glow-lg"
            >
              Start Your Free Trial
              <ArrowRight className="w-5 h-5" />
            </motion.a>
            <motion.a
              href="#"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-white bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-colors"
            >
              <Calendar className="w-5 h-5" />
              Book a Demo Call
            </motion.a>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-vexa-gray-light">
            <div className="flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-vexa-orange" />
              <span>Live Slack Support</span>
            </div>
            <div className="hidden sm:block w-1 h-1 rounded-full bg-vexa-gray-light" />
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-vexa-orange" />
              <span>hello@vexa.ai</span>
            </div>
            <div className="hidden sm:block w-1 h-1 rounded-full bg-vexa-gray-light" />
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-vexa-orange" />
              <span>Book a 15-min call</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
