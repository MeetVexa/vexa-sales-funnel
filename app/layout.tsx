import './globals.css';

export const metadata = {
  title: 'VEXA — Your AI Coworker That Executes Real Work',
  description: 'VEXA is a senior operations coworker for marketing agencies. Lives in Slack. Connects your CRM, calendars, ads, files, payments, and messaging — then runs real work across them.',
  keywords: 'AI coworker, Slack automation, marketing agency tools, CRM automation, workflow automation',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased bg-vexa-charcoal text-vexa-cream overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
