'use client';

import { motion } from 'framer-motion';
import { Plug, BrainCircuit, MessageSquare, ClipboardCheck, ArrowRight } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';

const steps = [
  {
    number: '01',
    icon: Plug,
    title: 'Connect Your Systems',
    description: 'Link GoHighLevel, Google Workspace, Meta Ads, Stripe, and your website in minutes. OAuth-based. Secure. No code required.',
    details: ['GHL • Google • Meta • Stripe • Slack • Your website'],
  },
  {
    number: '02',
    icon: BrainCircuit,
    title: 'VEXA Learns Your Workflows',
    description: 'VEXA maps your pipelines, campaigns, calendars, and team structure. It understands your terminology, your priorities, your way of working.',
    details: ['Pipeline mapping', 'Team roles & permissions', 'Campaign structures', 'Recurring workflows'],
  },
  {
    number: '03',
    icon: MessageSquare,
    title: 'Assign Tasks in Slack',
    description: 'Just @mention VEXA and ask. Natural language. No commands to memorize. "Move all warm leads to the nurture sequence and schedule follow-ups."',
    details: ['Natural language', 'Context aware', 'Multi-step requests', 'Proactive suggestions'],
  },
  {
    number: '04',
    icon: ClipboardCheck,
    title: 'VEXA Executes & Reports Back',
    description: 'Watch the work happen across every connected system. VEXA reports what was done, flags anything needing approval, and keeps a full audit trail.',
    details: ['Real-time updates', 'Approval gates', 'Error handling', 'Full audit log'],
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-24 lg:py-32 bg-vexa-charcoal overflow-hidden">
      <div className="absolute inset-0 bg-gradient-radial from-vexa-orange/5 via-transparent to-transparent pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="How It Works"
          title="Four Steps to an AI-Powered Agency"
          subtitle="From setup to execution in under an hour. VEXA integrates seamlessly with the tools you already use."
        />

        <div className="mt-16 relative">
          {/* Connecting line for desktop */}
          <div className="hidden lg:block absolute top-24 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-vexa-orange/40 via-vexa-orange/20 to-vexa-orange/40" />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="relative"
              >
                <div className="text-center lg:text-left">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-vexa-orange to-vexa-orange-light shadow-glow mb-5">
                    <step.icon className="w-7 h-7 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-vexa-orange/30 mb-2">{step.number}</div>
                  <h3 className="text-lg font-semibold text-white mb-3">{step.title}</h3>
                  <p className="text-sm text-vexa-gray-light leading-relaxed mb-4">{step.description}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {step.details.map((detail) => (
                      <span
                        key={detail}
                        className="px-2.5 py-1 text-xs font-medium text-vexa-cream bg-white/5 border border-white/10 rounded-lg"
                      >
                        {detail}
                      </span>
                    ))}
                  </div>
                </div>

                {i < steps.length - 1 && (
                  <div className="hidden lg:flex absolute top-8 -right-3 items-center justify-center w-6 h-6">
                    <ArrowRight className="w-5 h-5 text-vexa-orange/40" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 glass-card rounded-2xl p-6 lg:p-8"
        >
          <div className="flex flex-col lg:flex-row items-center gap-6">
            <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-vexa-orange/10 border border-vexa-orange/20 flex items-center justify-center">
              <ClipboardCheck className="w-7 h-7 text-vexa-orange" />
            </div>
            <div className="flex-1 text-center lg:text-left">
              <h3 className="text-lg font-semibold text-white mb-1">Average setup time: 23 minutes</h3>
              <p className="text-sm text-vexa-gray-light">
                Most agencies are up and running with VEXA in under 30 minutes. No engineering team needed. No complex configurations. Just connect and go.
              </p>
            </div>
            <a
              href="#demo"
              className="flex-shrink-0 inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-vexa-orange hover:bg-vexa-orange-light rounded-xl transition-colors shadow-glow"
            >
              Start Your Setup
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
