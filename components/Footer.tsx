import { Zap, Mail, MessageSquare } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-vexa-charcoal border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-vexa-orange to-vexa-orange-light flex items-center justify-center">
                <Zap className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-bold text-white">VEXA</span>
            </div>
            <p className="text-sm text-vexa-gray-light leading-relaxed">
              Your senior operations coworker. Lives in Slack. Executes real work across your connected systems.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Product</h4>
            <ul className="space-y-2.5">
              {['Features', 'Integrations', 'Pricing', 'Security', 'API'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-vexa-gray-light hover:text-vexa-orange transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Company</h4>
            <ul className="space-y-2.5">
              {['About', 'Blog', 'Careers', 'Contact', 'Partners'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-vexa-gray-light hover:text-vexa-orange transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-vexa-gray-light">
                <Mail className="w-4 h-4 text-vexa-orange" />
                hello@vexa.ai
              </li>
              <li className="flex items-center gap-2 text-sm text-vexa-gray-light">
                <MessageSquare className="w-4 h-4 text-vexa-orange" />
                @VEXA in Slack
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-vexa-gray-light">
            © {new Date().getFullYear()} VEXA. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {['Privacy', 'Terms', 'Cookies'].map((item) => (
              <a key={item} href="#" className="text-xs text-vexa-gray-light hover:text-vexa-orange transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
