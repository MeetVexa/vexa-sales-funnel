'use client';

import { motion } from 'framer-motion';
import { Star, TrendingUp, Clock, Users, Quote } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';

const testimonials = [
  {
    quote: "VEXA paid for itself in the first week. We were spending 15+ hours a week on pipeline management alone. Now it's completely hands-off. Our team actually focuses on strategy again.",
    author: 'Sarah Mitchell',
    role: 'CEO, Amplify Digital Agency',
    metrics: [
      { label: 'Hours Saved', value: '15+ / week', icon: Clock },
      { label: 'Pipeline Velocity', value: '+43%', icon: TrendingUp },
    ],
    rating: 5,
  },
  {
    quote: "I was skeptical. We tried every automation tool out there. But VEXA is different — it actually understands context. I told it to 'handle the Q1 campaign wrap-up' and it did. Across GHL, Meta, and Google Sheets.",
    author: 'Marcus Chen',
    role: 'Operations Director, GrowthLab',
    metrics: [
      { label: 'Error Reduction', value: '-91%', icon: TrendingUp },
      { label: 'Team Capacity', value: '+2 FTE', icon: Users },
    ],
    rating: 5,
  },
  {
    quote: "The approval gates are what sold us. We needed something that could execute but not go rogue. VEXA proposes, we approve, it delivers. Perfect balance of autonomy and control.",
    author: 'Jessica Torres',
    role: 'Founder, Nexus Media Group',
    metrics: [
      { label: 'Ad Spend Efficiency', value: '+28%', icon: TrendingUp },
      { label: 'Reporting Time', value: '-85%', icon: Clock },
    ],
    rating: 5,
  },
];

const caseStudies = [
  {
    title: 'From Chaos to 6x Output',
    description: 'A 12-person agency automated 78% of their repetitive tasks in 30 days.',
    before: '45 hrs/week admin',
    after: '9 hrs/week admin',
    result: '6x throughput increase',
  },
  {
    title: '$200K Saved in Year One',
    description: 'Mid-size agency replaced 3 administrative roles with VEXA + 1 ops lead.',
    before: '$340K annual ops payroll',
    after: '$140K annual ops payroll',
    result: '$200K saved, 40% faster delivery',
  },
];

export default function SocialProof() {
  return (
    <section id="social-proof" className="relative py-24 lg:py-32 bg-vexa-charcoal overflow-hidden">
      <div className="absolute inset-0 bg-gradient-radial from-vexa-orange/5 via-transparent to-transparent pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Social Proof"
          title="Trusted by Agencies That Demand Results"
          subtitle="Real agencies. Real workflows. Real transformations. These aren't pilot projects — they're daily operations."
        />

        <div className="mt-16 grid lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={testimonial.author}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative p-6 lg:p-8 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-vexa-orange/20 transition-all"
            >
              <Quote className="w-8 h-8 text-vexa-orange/20 mb-4" />
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-vexa-orange text-vexa-orange" />
                ))}
              </div>
              <p className="text-sm text-vexa-cream/90 leading-relaxed mb-6">{testimonial.quote}</p>

              <div className="space-y-3 mb-6">
                {testimonial.metrics.map((metric) => (
                  <div key={metric.label} className="flex items-center justify-between p-2.5 rounded-lg bg-white/5">
                    <div className="flex items-center gap-2">
                      <metric.icon className="w-4 h-4 text-vexa-orange" />
                      <span className="text-xs text-vexa-gray-light">{metric.label}</span>
                    </div>
                    <span className="text-xs font-semibold text-vexa-orange">{metric.value}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-white/5">
                <div className="text-sm font-semibold text-white">{testimonial.author}</div>
                <div className="text-xs text-vexa-gray-light">{testimonial.role}</div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 grid sm:grid-cols-2 gap-6">
          {caseStudies.map((study, i) => (
            <motion.div
              key={study.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="p-6 rounded-2xl bg-gradient-to-br from-vexa-orange/10 to-transparent border border-vexa-orange/20"
            >
              <h3 className="text-lg font-semibold text-white mb-2">{study.title}</h3>
              <p className="text-sm text-vexa-gray-light mb-5">{study.description}</p>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-red-400" />
                  <span className="text-xs text-vexa-gray-light line-through">Before: {study.before}</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-green-400" />
                  <span className="text-xs text-vexa-cream">After: {study.after}</span>
                </div>
                <div className="mt-3 pt-3 border-t border-white/5">
                  <span className="text-sm font-semibold text-vexa-orange">{study.result}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 text-center"
        >
          <p className="text-xs font-semibold tracking-widest uppercase text-vexa-gray-light mb-6">
            Integrates seamlessly with
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 lg:gap-10">
            {['GoHighLevel', 'Google Workspace', 'Meta Business', 'Stripe', 'Slack', 'Vercel', 'OpenAI'].map((name) => (
              <div key={name} className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-vexa-gray-light hover:border-vexa-orange/30 transition-colors">
                {name}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
