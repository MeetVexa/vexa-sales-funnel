'use client';

import { motion } from 'framer-motion';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell,
} from 'recharts';
import SectionHeading from '@/components/SectionHeading';
import { AlertTriangle, Clock, Users, RotateCcw } from 'lucide-react';

const timeData = [
  { name: 'Data Entry', hours: 12, fill: '#FF6B35' },
  { name: 'Context Switching', hours: 8, fill: '#FF8C5A' },
  { name: 'Manual Reporting', hours: 6, fill: '#FFB088' },
  { name: 'Follow-ups', hours: 5, fill: '#E55A28' },
  { name: 'Tool Management', hours: 4, fill: '#2D2D2D' },
];

const pieData = [
  { name: 'Deep Work', value: 28, color: '#FF6B35' },
  { name: 'Busywork', value: 72, color: '#2D2D2D' },
];

const painPoints = [
  {
    icon: Clock,
    title: 'Endless Context Switching',
    description: 'Your team jumps between 8+ tools daily. CRM, calendar, ads manager, email, Drive, Slack. Every switch costs 23 minutes of focus.',
  },
  {
    icon: RotateCcw,
    title: 'Repetitive Manual Work',
    description: 'Updating pipelines, tagging leads, sending follow-ups, generating reports. The same tasks. Every single day. Eating your margins.',
  },
  {
    icon: AlertTriangle,
    title: 'Things Fall Through Cracks',
    description: 'Missed follow-ups. Stale pipelines. Campaigns that should have been paused. Human error costs agencies $50K+ per year in lost deals.',
  },
  {
    icon: Users,
    title: 'Overwhelmed Teams',
    description: 'Your best people are drowning in admin work. They joined to do creative, strategic work — not copy-paste between dashboards.',
  },
];

export default function Problem() {
  return (
    <section id="problem" className="relative py-24 lg:py-32 bg-vexa-charcoal overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-vexa-charcoal via-vexa-charcoal-light/20 to-vexa-charcoal pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="The Problem"
          title="Agencies Are Drowning in Busywork"
          subtitle="The average marketing agency loses 35+ hours per week to repetitive manual tasks. That's nearly a full-time employee worth of capacity — wasted."
        />

        <div className="mt-16 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {painPoints.map((point, i) => (
              <motion.div
                key={point.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="flex gap-4 p-5 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-vexa-orange/20 hover:bg-white/[0.05] transition-all group"
              >
                <div className="w-11 h-11 rounded-xl bg-vexa-orange/10 border border-vexa-orange/20 flex items-center justify-center flex-shrink-0 group-hover:bg-vexa-orange/20 transition-colors">
                  <point.icon className="w-5 h-5 text-vexa-orange" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-white mb-1">{point.title}</h3>
                  <p className="text-sm text-vexa-gray-light leading-relaxed">{point.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="glass-card rounded-2xl p-6">
              <h3 className="text-sm font-semibold text-white mb-4">Weekly Hours Lost to Repetitive Tasks</h3>
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={timeData} layout="vertical" margin={{ left: 0, right: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                  <XAxis type="number" hide />
                  <YAxis dataKey="name" type="category" width={120} tick={{ fill: '#9CA3AF', fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{
                      background: '#1A1A1A',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '12px',
                      color: '#FFF8F0',
                    }}
                  />
                  <Bar dataKey="hours" radius={[0, 6, 6, 0]} barSize={28}>
                    {timeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="glass-card rounded-2xl p-6">
              <h3 className="text-sm font-semibold text-white mb-2">How Agency Time Is Actually Spent</h3>
              <div className="flex items-center gap-8">
                <ResponsiveContainer width="100%" height={180}>
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={75}
                      paddingAngle={4}
                      dataKey="value"
                      stroke="none"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        background: '#1A1A1A',
                        border: '1px solid rgba(255,255,255,0.1)',
                        borderRadius: '12px',
                        color: '#FFF8F0',
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
                <div className="space-y-3 flex-shrink-0">
                  {pieData.map((item) => (
                    <div key={item.name} className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ background: item.color }} />
                      <span className="text-sm text-vexa-gray-light">{item.name}</span>
                      <span className="text-sm font-semibold text-white">{item.value}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
