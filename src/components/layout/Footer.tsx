import Link from 'next/link';

const footerLinks = {
  Platform: [
    { href: '/games', label: 'All Games' },
    { href: '/categories', label: 'Categories' },
    { href: '/search', label: 'Search' },
  ],
  Categories: [
    { href: '/categories/action', label: 'Action' },
    { href: '/categories/puzzle', label: 'Puzzle' },
    { href: '/categories/racing', label: 'Racing' },
    { href: '/categories/rpg', label: 'RPG' },
  ],
  Company: [
    { href: '/about', label: 'About Us' },
    { href: '/privacy', label: 'Privacy Policy' },
    { href: '/terms', label: 'Terms of Service' },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-surface-900/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="py-12 md:py-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {/* Brand */}
            <div className="col-span-2 md:col-span-1">
              <Link href="/" className="flex items-center gap-2.5 mb-4">
                <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-brand-300 to-accent-electric">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className="w-4 h-4 text-white"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polygon points="5 3 19 12 5 21 5 3" />
                  </svg>
                </div>
                <span className="font-heading text-lg font-bold text-white">
                  NEXUS<span className="text-brand-300">PLAY</span>
                </span>
              </Link>
              <p className="text-sm text-slate-500 leading-relaxed max-w-xs">
                The ultimate destination for free online HTML5 games. Play
                instantly, no downloads required.
              </p>
            </div>

            {/* Links */}
            {Object.entries(footerLinks).map(([title, links]) => (
              <div key={title}>
                <h3 className="text-sm font-semibold text-white mb-3">
                  {title}
                </h3>
                <ul className="space-y-2">
                  {links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-slate-500 hover:text-brand-300 transition-colors duration-200"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="py-6 border-t border-white/[0.04] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-600">
            &copy; {new Date().getFullYear()} NexusPlay. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {['Twitter', 'Discord', 'GitHub'].map((social) => (
              <span
                key={social}
                className="text-xs text-slate-600 hover:text-slate-400 transition-colors cursor-pointer"
              >
                {social}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
