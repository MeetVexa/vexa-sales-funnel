'use client';

import { motion } from 'framer-motion';
import { MessageSquare, CheckCircle, Brain, Workflow, Lock } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';

const differentiators = [
  {
    icon: Brain,
    title: 'Remembers Everything',
    description: 'VEXA maintains context across conversations, projects, and systems. It knows your pipeline, your campaigns, your team — and never forgets.',
  },
  {
    icon: Workflow,
    title: 'Orchestrates Across Systems',
    description: 'One request can trigger actions across GHL, Google, Meta, Stripe, and your website. VEXA coordinates the entire workflow, not just one tool.',
  },
  {
    icon: CheckCircle,
    title: 'Approval Gates for Safety',
    description: 'Sensitive writes require your approval. VEXA proposes, you confirm. Full audit trail of every action, every system, every time.',
  },
  {
    icon: Lock,
    title: 'Enterprise-Grade Security',
    description: 'SOC 2 compliant. Encrypted connections. OAuth-only access. Your data never trains our models. Agency-grade security from day one.',
  },
];

export default function Solution() {
  return (
    <section id="solution" className="relative py-24 lg:py-32 bg-vexa-charcoal overflow-hidden">
      <div className="absolute inset-0 bg-gradient-radial from-vexa-orange/5 via-transparent to-transparent pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="The Solution"
          title="Meet VEXA. Your New Senior Operations Coworker."
          subtitle="VEXA doesn't just chat — it executes real work across your connected systems, with memory, context, and approval gates."
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-vexa-orange/20 to-vexa-orange-light/10 border border-vexa-orange/30 rounded-2xl">
            <MessageSquare className="w-5 h-5 text-vexa-orange" />
            <span className="text-lg font-semibold text-white">
              Lives in Slack. Works across everything.
            </span>
          </div>
        </motion.div>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {differentiators.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative p-6 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-vexa-orange/30 hover:bg-white/[0.06] transition-all"
            >
              <div className="w-12 h-12 rounded-xl bg-vexa-orange/10 border border-vexa-orange/20 flex items-center justify-center mb-4 group-hover:bg-vexa-orange/20 group-hover:scale-110 transition-all">
                <item.icon className="w-6 h-6 text-vexa-orange" />
              </div>
              <h3 className="text-base font-semibold text-white mb-2">{item.title}</h3>
              <p className="text-sm text-vexa-gray-light leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 relative"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-vexa-orange/20 via-vexa-orange-light/10 to-vexa-orange/20 rounded-3xl blur-2xl opacity-30" />
          <div className="relative glass-card rounded-3xl p-8 lg:p-12 text-center">
            <h3 className="text-2xl lg:text-3xl font-bold text-white mb-4">
              VEXA doesn't just answer questions. It <span className="gradient-text">executes tasks</span>.
            </h3>
            <p className="text-lg text-vexa-gray-light max-w-2xl mx-auto mb-8">
              Ask it to update a campaign, reschedule meetings, generate a report, or deploy a website change — and it does the work. Not a draft. Not a suggestion. The actual work.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {['Update CRM Pipeline', 'Schedule Follow-ups', 'Pause Ad Campaigns', 'Generate Reports', 'Deploy Website Updates'].map((task) => (
                <span
                  key={task}
                  className="px-4 py-2 text-sm font-medium text-vexa-cream bg-white/5 border border-white/10 rounded-full"
                >
                  {task}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
