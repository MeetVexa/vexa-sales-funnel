'use client';

import { motion } from 'framer-motion';
import {
  Users, Calendar, FileText, Megaphone, CreditCard, Globe, MessageSquare,
  BarChart3, Mail, Shield, Zap, FolderOpen,
} from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';

const features = [
  {
    icon: Users,
    title: 'CRM Orchestration',
    description: 'Manage contacts, pipelines, opportunities, and tasks in GoHighLevel — all from Slack. Update stages, assign owners, trigger automations.',
    highlight: true,
  },
  {
    icon: Calendar,
    title: 'Calendar Management',
    description: 'Schedule, reschedule, and manage appointments across Google Calendar. Send reminders, block focus time, coordinate team availability.',
  },
  {
    icon: FolderOpen,
    title: 'Google Workspace',
    description: 'Create Docs, update Sheets, organize Drive folders, and manage Calendar events. Your entire Google workspace, voice-controlled.',
  },
  {
    icon: Megaphone,
    title: 'Meta Ads Management',
    description: 'Check campaign performance, pause underperforming ads, adjust budgets, and generate ad reports — without opening Ads Manager.',
  },
  {
    icon: CreditCard,
    title: 'Stripe & Payments',
    description: 'Track invoices, process refunds, update subscriptions, and generate revenue reports. Full visibility into your payment flow.',
  },
  {
    icon: Globe,
    title: 'Website Updates',
    description: 'Deploy content changes, publish blog posts, update landing pages, and manage SEO metadata. Your web team, in Slack.',
  },
  {
    icon: MessageSquare,
    title: 'Slack Operations',
    description: 'Create channels, manage permissions, schedule announcements, and coordinate team workflows. VEXA is a Slack native.',
  },
  {
    icon: BarChart3,
    title: 'Reporting & Analytics',
    description: 'Generate cross-platform reports in seconds. Combine data from GHL, Meta, Stripe, and Google into beautiful, actionable dashboards.',
  },
  {
    icon: Mail,
    title: 'Email Automation',
    description: 'Draft, schedule, and send emails. Manage sequences, track opens and clicks, and follow up with leads automatically.',
  },
  {
    icon: Shield,
    title: 'Approval Workflows',
    description: 'Set approval gates for sensitive actions. VEXA proposes, you confirm. Full audit trail and compliance built in.',
  },
  {
    icon: Zap,
    title: 'Workflow Automation',
    description: 'Build custom automations that span multiple systems. Trigger complex workflows with a single Slack message.',
  },
  {
    icon: FileText,
    title: 'Content Generation',
    description: 'Write blog posts, ad copy, email sequences, and social media content. On-brand, optimized, and ready to publish.',
  },
];

export default function Features() {
  return (
    <section id="features" className="relative py-24 lg:py-32 bg-vexa-charcoal overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-vexa-charcoal-light/10 to-transparent pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Features"
          title="Everything VEXA Can Do"
          subtitle="One AI coworker. Twelve powerful capabilities. Connected to every system your agency runs on."
        />

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className={`group relative p-6 rounded-2xl border transition-all hover:-translate-y-1 ${
                feature.highlight
                  ? 'bg-vexa-orange/5 border-vexa-orange/30 shadow-glow'
                  : 'bg-white/[0.03] border-white/5 hover:border-vexa-orange/20 hover:bg-white/[0.06]'
              }`}
            >
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 ${
                feature.highlight
                  ? 'bg-vexa-orange/20'
                  : 'bg-vexa-orange/10 group-hover:bg-vexa-orange/20'
              } transition-colors`}>
                <feature.icon className="w-5 h-5 text-vexa-orange" />
              </div>
              <h3 className="text-base font-semibold text-white mb-2">{feature.title}</h3>
              <p className="text-sm text-vexa-gray-light leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
