'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Play, MessageSquare, Shield, Clock, Zap } from 'lucide-react';
import ParticleBackground from '@/components/ParticleBackground';
import GradientOrb from '@/components/GradientOrb';

const trustLogos = [
  { name: 'GoHighLevel', icon: 'GHL' },
  { name: 'Google Workspace', icon: 'Google' },
  { name: 'Meta Ads', icon: 'Meta' },
  { name: 'Stripe', icon: 'Stripe' },
  { name: 'Slack', icon: 'Slack' },
  { name: 'OpenAI', icon: 'OpenAI' },
];

const badges = [
  { icon: Shield, text: 'SOC 2 Compliant' },
  { icon: Clock, text: '24/7 Execution' },
  { icon: Zap, text: '< 2s Response' },
];

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-vexa-charcoal">
      <ParticleBackground />
      <GradientOrb className="w-[600px] h-[600px] -top-40 -right-40 bg-vexa-orange" delay={0} />
      <GradientOrb className="w-[400px] h-[400px] top-1/2 -left-40 bg-vexa-orange-light" delay={1} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 lg:py-40">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <div className="flex items-center gap-2 mb-6">
              <div className="flex items-center gap-1.5 px-3 py-1.5 bg-white/5 border border-white/10 rounded-full">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-xs font-medium text-vexa-cream/80">Now accepting agencies</span>
              </div>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-[1.1] mb-6 text-balance">
              Your Most Reliable{' '}
              <span className="gradient-text">Coworker</span>{' '}
              Never Takes a Break
            </h1>

            <p className="text-lg sm:text-xl text-vexa-gray-light mb-8 max-w-xl leading-relaxed">
              VEXA lives in Slack and handles real work across your CRM, calendars, ads, files, payments, and websites. A senior operations teammate that executes — not just answers.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <motion.a
                href="#demo"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-base font-semibold text-white bg-vexa-orange hover:bg-vexa-orange-light rounded-xl transition-colors shadow-glow"
              >
                See VEXA in Action
                <ArrowRight className="w-4 h-4" />
              </motion.a>
              <motion.a
                href="#how-it-works"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-base font-semibold text-white bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-colors"
              >
                <Play className="w-4 h-4" />
                Watch How It Works
              </motion.a>
            </div>

            <div className="flex flex-wrap gap-3">
              {badges.map((badge) => (
                <div
                  key={badge.text}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg"
                >
                  <badge.icon className="w-3.5 h-3.5 text-vexa-orange" />
                  <span className="text-xs font-medium text-vexa-cream/80">{badge.text}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            className="relative"
          >
            <div className="relative bg-vexa-charcoal-light/80 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl">
              <div className="flex items-center gap-3 mb-5 pb-4 border-b border-white/5">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-vexa-orange to-vexa-orange-light flex items-center justify-center">
                  <MessageSquare className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">VEXA</div>
                  <div className="text-xs text-vexa-gray-light">AI Operations Coworker</div>
                </div>
                <div className="ml-auto flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-400/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-400/80" />
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-xs font-bold text-blue-400">SJ</span>
                  </div>
                  <div className="bg-white/5 rounded-xl rounded-tl-sm px-4 py-2.5">
                    <p className="text-sm text-vexa-cream">VEXA, create a new pipeline stage for "Qualified Lead" in GHL and move all contacts tagged "warm" into it.</p>
                  </div>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.2 }}
                  className="flex gap-3"
                >
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-vexa-orange to-vexa-orange-light flex items-center justify-center flex-shrink-0">
                    <Zap className="w-4 h-4 text-white" />
                  </div>
                  <div className="bg-vexa-orange/10 border border-vexa-orange/20 rounded-xl rounded-tl-sm px-4 py-2.5">
                    <p className="text-sm text-vexa-cream">
                      ✅ Done. Created "Qualified Lead" stage in pipeline <strong>Main Sales</strong>. Moved <strong>24 contacts</strong> with tag "warm". Here's the summary:
                    </p>
                    <div className="mt-2 bg-vexa-charcoal/50 rounded-lg p-2 text-xs text-vexa-gray-light space-y-1">
                      <div>• Pipeline: Main Sales → Qualified Lead</div>
                      <div>• Contacts moved: 24</div>
                      <div>• Follow-up tasks scheduled: 24</div>
                    </div>
                    <p className="text-xs text-vexa-gray-light mt-2">⚠️ Approval required for email sequence activation. Reply "approve" to send.</p>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 2.2 }}
                  className="flex gap-3"
                >
                  <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-xs font-bold text-blue-400">SJ</span>
                  </div>
                  <div className="bg-white/5 rounded-xl rounded-tl-sm px-4 py-2.5">
                    <p className="text-sm text-vexa-cream">approve — great work</p>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 2.8 }}
                  className="flex gap-3"
                >
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-vexa-orange to-vexa-orange-light flex items-center justify-center flex-shrink-0">
                    <Zap className="w-4 h-4 text-white" />
                  </div>
                  <div className="bg-vexa-orange/10 border border-vexa-orange/20 rounded-xl rounded-tl-sm px-4 py-2.5">
                    <p className="text-sm text-vexa-cream">✅ Email sequences activated. 24 contacts will receive the nurture sequence starting tomorrow at 9am. I'll track opens and report back.</p>
                  </div>
                </motion.div>
              </div>
            </div>

            <div className="absolute -bottom-4 -right-4 w-full h-full bg-gradient-to-br from-vexa-orange/20 to-transparent rounded-2xl -z-10" />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-20 lg:mt-28"
        >
          <p className="text-center text-xs font-semibold tracking-widest uppercase text-vexa-gray-light mb-6">
            Trusted by agencies using
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-12">
            {trustLogos.map((logo) => (
              <div
                key={logo.name}
                className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-xl hover:border-vexa-orange/30 transition-colors"
              >
                <span className="text-sm font-semibold text-vexa-cream/70">{logo.icon}</span>
                <span className="text-sm text-vexa-gray-light">{logo.name}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
