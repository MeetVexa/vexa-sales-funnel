'use client';

import { motion } from 'framer-motion';
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line,
} from 'recharts';
import SectionHeading from '@/components/SectionHeading';
import AnimatedCounter from '@/components/AnimatedCounter';

const stats = [
  { label: 'Hours Saved Per Week', value: 35, suffix: '+', prefix: '' },
  { label: 'Tasks Completed Autonomously', value: 500, suffix: '+', prefix: '' },
  { label: 'Reduction in Manual Errors', value: 94, suffix: '%', prefix: '' },
  { label: 'Faster Campaign Execution', value: 6, suffix: 'x', prefix: '' },
];

const roiData = [
  { month: 'Jan', before: 45, after: 45 },
  { month: 'Feb', before: 48, after: 62 },
  { month: 'Mar', before: 50, after: 78 },
  { month: 'Apr', before: 52, after: 95 },
  { month: 'May', before: 55, after: 115 },
  { month: 'Jun', before: 58, after: 132 },
];

const taskData = [
  { week: 'W1', manual: 120, automated: 12 },
  { week: 'W2', manual: 115, automated: 45 },
  { week: 'W3', manual: 110, automated: 78 },
  { week: 'W4', manual: 105, automated: 120 },
  { week: 'W5', manual: 100, automated: 155 },
  { week: 'W6', manual: 95, automated: 190 },
];

const efficiencyData = [
  { day: 'Mon', hours: 2.5 },
  { day: 'Tue', hours: 3.2 },
  { day: 'Wed', hours: 4.1 },
  { day: 'Thu', hours: 3.8 },
  { day: 'Fri', hours: 5.2 },
];

export default function Numbers() {
  return (
    <section id="numbers" className="relative py-24 lg:py-32 bg-vexa-charcoal overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-vexa-charcoal-light/10 via-transparent to-vexa-charcoal-light/10 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="The Numbers"
          title="Real Results. Real ROI."
          subtitle="Agencies using VEXA report dramatic time savings, fewer errors, and faster execution — all measured and verified."
        />

        <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center p-6 rounded-2xl bg-white/[0.03] border border-white/5"
            >
              <div className="text-3xl lg:text-4xl font-bold gradient-text mb-2">
                <AnimatedCounter end={stat.value} suffix={stat.suffix} prefix={stat.prefix} />
              </div>
              <div className="text-xs lg:text-sm text-vexa-gray-light">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 grid lg:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card rounded-2xl p-6"
          >
            <h3 className="text-sm font-semibold text-white mb-1">Productivity: Before vs After VEXA</h3>
            <p className="text-xs text-vexa-gray-light mb-4">Tasks completed per week (index)</p>
            <ResponsiveContainer width="100%" height={260}>
              <AreaChart data={roiData}>
                <defs>
                  <linearGradient id="colorAfter" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#FF6B35" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#FF6B35" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorBefore" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6B7280" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#6B7280" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" tick={{ fill: '#9CA3AF', fontSize: 12 }} />
                <YAxis tick={{ fill: '#9CA3AF', fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    background: '#1A1A1A',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '12px',
                    color: '#FFF8F0',
                  }}
                />
                <Area type="monotone" dataKey="before" stroke="#6B7280" strokeWidth={2} fill="url(#colorBefore)" name="Before VEXA" />
                <Area type="monotone" dataKey="after" stroke="#FF6B35" strokeWidth={2} fill="url(#colorAfter)" name="With VEXA" />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card rounded-2xl p-6"
          >
            <h3 className="text-sm font-semibold text-white mb-1">Manual Tasks vs. Automated Tasks</h3>
            <p className="text-xs text-vexa-gray-light mb-4">Weekly task volume shift</p>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={taskData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="week" tick={{ fill: '#9CA3AF', fontSize: 12 }} />
                <YAxis tick={{ fill: '#9CA3AF', fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    background: '#1A1A1A',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '12px',
                    color: '#FFF8F0',
                  }}
                />
                <Bar dataKey="manual" fill="#6B7280" radius={[4, 4, 0, 0]} name="Manual Tasks" />
                <Bar dataKey="automated" fill="#FF6B35" radius={[4, 4, 0, 0]} name="Automated by VEXA" />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-6 glass-card rounded-2xl p-6"
        >
          <h3 className="text-sm font-semibold text-white mb-1">Daily Hours Saved by Team</h3>
          <p className="text-xs text-vexa-gray-light mb-4">Average hours reclaimed per day across all connected team members</p>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={efficiencyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" tick={{ fill: '#9CA3AF', fontSize: 12 }} />
              <YAxis tick={{ fill: '#9CA3AF', fontSize: 12 }} />
              <Tooltip
                contentStyle={{
                  background: '#1A1A1A',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '12px',
                  color: '#FFF8F0',
                }}
              />
              <Line type="monotone" dataKey="hours" stroke="#FF6B35" strokeWidth={3} dot={{ fill: '#FF6B35', r: 5 }} name="Hours Saved" />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>
      </div>
    </section>
  );
}
