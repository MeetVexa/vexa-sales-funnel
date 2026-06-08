'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Shield, Lock, HeadphonesIcon, RotateCcw } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';

const faqs = [
  {
    question: 'Is VEXA secure? Can it access sensitive client data?',
    answer: 'VEXA uses OAuth 2.0 for all integrations — we never store your passwords. All data is encrypted in transit and at rest. We are SOC 2 Type II compliant, and your data never trains our AI models. We also offer SSO, role-based access control, and full audit logs.',
    icon: Shield,
  },
  {
    question: 'Does VEXA really execute tasks, or just suggest them?',
    answer: 'VEXA executes. When you ask it to update a pipeline, schedule meetings, or pause a campaign — it performs the actual action across your connected systems. For sensitive operations (spending changes, bulk deletions, client-facing sends), VEXA proposes the action and waits for your approval.',
    icon: RotateCcw,
  },
  {
    question: 'What if VEXA makes a mistake?',
    answer: 'All actions have approval gates for writes, and VEXA shows you exactly what it plans to do before doing it. For destructive actions, approval is required. Every action is logged with full context, so you can review and undo if needed. Our error rate is under 0.3% — lower than most human operations.',
    icon: HeadphonesIcon,
  },
  {
    question: 'How long does setup take?',
    answer: 'Most agencies are fully connected within 20-30 minutes. Connect your Slack workspace, authenticate your systems via OAuth (GHL, Google, Meta, Stripe), and VEXA begins learning your workflows immediately. No engineering team needed.',
    icon: Lock,
  },
  {
    question: 'Which systems does VEXA integrate with?',
    answer: 'GoHighLevel, Google Workspace (Calendar, Drive, Docs, Sheets), Meta Business Manager (Ads), Stripe, Slack, Vercel, and most websites via API. We add new integrations monthly based on agency demand.',
    icon: Shield,
  },
  {
    question: 'Can I customize VEXA for my specific workflows?',
    answer: 'Absolutely. VEXA learns your terminology, pipeline structure, campaign naming conventions, and team roles. Growth and Scale plans include custom workflow automation and dedicated AI training for your agency\'s unique processes.',
    icon: RotateCcw,
  },
  {
    question: 'What happens if I exceed my task limit on the Starter plan?',
    answer: 'VEXA will notify you when you approach your limit. You can upgrade instantly, or tasks will queue until your next billing cycle. We never interrupt critical workflows without warning.',
    icon: HeadphonesIcon,
  },
  {
    question: 'Do you offer discounts for annual billing?',
    answer: 'Yes — annual plans include 2 months free (17% discount). Contact our team for multi-agency or franchise pricing on Scale plans.',
    icon: Lock,
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-24 lg:py-32 bg-vexa-charcoal overflow-hidden">
      <div className="absolute inset-0 bg-gradient-radial from-vexa-orange/5 via-transparent to-transparent pointer-events-none" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="FAQ"
          title="Questions? We've Got Answers."
          subtitle="Everything you need to know about bringing VEXA into your agency."
        />

        <div className="mt-16 space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={faq.question}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="rounded-xl bg-white/[0.03] border border-white/5 overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center gap-4 p-5 text-left hover:bg-white/[0.02] transition-colors"
              >
                <div className="w-9 h-9 rounded-lg bg-vexa-orange/10 flex items-center justify-center flex-shrink-0">
                  <faq.icon className="w-4 h-4 text-vexa-orange" />
                </div>
                <span className="flex-1 text-sm font-medium text-white">{faq.question}</span>
                <motion.div
                  animate={{ rotate: openIndex === i ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <ChevronDown className="w-5 h-5 text-vexa-gray-light flex-shrink-0" />
                </motion.div>
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="px-5 pb-5 pl-[4.5rem]">
                      <p className="text-sm text-vexa-gray-light leading-relaxed">{faq.answer}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 text-center"
        >
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 p-6 rounded-2xl bg-white/[0.03] border border-white/5">
            <div className="text-left">
              <p className="text-sm font-medium text-white">Still have questions?</p>
              <p className="text-xs text-vexa-gray-light">Our team is happy to help — usually responds in under 5 minutes.</p>
            </div>
            <a
              href="#demo"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-vexa-orange hover:bg-vexa-orange-light rounded-xl transition-colors shadow-glow whitespace-nowrap"
            >
              Chat With Us
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
