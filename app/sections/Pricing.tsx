'use client';

import { motion } from 'framer-motion';
import { Check, Zap } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';

const plans = [
  {
    name: 'Starter',
    price: 299,
    description: 'Perfect for solo agencies and small teams getting started with AI operations.',
    features: [
      'Slack integration',
      'GoHighLevel + Google Workspace',
      '100 tasks/month',
      'Basic reporting',
      'Email support',
      '1 workspace',
    ],
    cta: 'Start Free Trial',
    popular: false,
  },
  {
    name: 'Growth',
    price: 799,
    description: 'For growing agencies that need serious automation across all their tools.',
    features: [
      'Everything in Starter',
      'Meta Ads + Stripe',
      'Website deployment access',
      'Unlimited tasks',
      'Advanced analytics & charts',
      'Approval workflows',
      'Priority Slack support',
      '3 workspaces',
    ],
    cta: 'Start Free Trial',
    popular: true,
  },
  {
    name: 'Scale',
    price: 1999,
    description: 'Enterprise-grade AI operations for agencies managing multiple brands and teams.',
    features: [
      'Everything in Growth',
      'Custom integrations',
      'Dedicated AI training',
      'SSO & advanced security',
      'Custom workflows',
      'Dedicated success manager',
      'SLA guarantee',
      'Unlimited workspaces',
    ],
    cta: 'Contact Sales',
    popular: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="relative py-24 lg:py-32 bg-vexa-charcoal overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-vexa-charcoal-light/10 to-transparent pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Pricing"
          title="Simple Pricing. Extraordinary Value."
          subtitle="One AI coworker replaces thousands of hours of manual work. Choose the plan that fits your agency's scale."
        />

        <div className="mt-16 grid md:grid-cols-3 gap-6 lg:gap-8 items-start">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative rounded-2xl p-6 lg:p-8 ${
                plan.popular
                  ? 'bg-gradient-to-b from-vexa-orange/10 to-vexa-charcoal border-2 border-vexa-orange/40 shadow-glow scale-105 z-10'
                  : 'bg-white/[0.03] border border-white/5 hover:border-white/10'
              } transition-all`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-vexa-orange to-vexa-orange-light rounded-full text-xs font-semibold text-white flex items-center gap-1.5">
                  <Zap className="w-3 h-3" />
                  Most Popular
                </div>
              )}

              <h3 className="text-lg font-semibold text-white mb-2">{plan.name}</h3>
              <div className="flex items-baseline gap-1 mb-3">
                <span className="text-4xl font-bold text-white">${plan.price}</span>
                <span className="text-sm text-vexa-gray-light">/month</span>
              </div>
              <p className="text-sm text-vexa-gray-light mb-6">{plan.description}</p>

              <a
                href="#demo"
                className={`block w-full text-center py-3 rounded-xl text-sm font-semibold mb-6 transition-colors ${
                  plan.popular
                    ? 'bg-vexa-orange hover:bg-vexa-orange-light text-white shadow-glow'
                    : 'bg-white/5 hover:bg-white/10 text-white border border-white/10'
                }`}
              >
                {plan.cta}
              </a>

              <ul className="space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-vexa-orange flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-vexa-cream/80">{feature}</span>
                  </li>
                ))}
              </ul>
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
          <p className="text-sm text-vexa-gray-light">
            All plans include a <span className="text-vexa-orange font-semibold">14-day free trial</span>. No credit card required. Cancel anytime.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
