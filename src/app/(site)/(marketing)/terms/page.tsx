import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'NexusPlay terms of service — rules and guidelines for using our platform.',
};

export default function TermsPage() {
  return (
    <div className="pt-24 pb-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-white mb-2">Terms of Service</h1>
        <p className="text-sm text-white/40 mb-8">Last updated: February 2026</p>

        <div className="space-y-8">
          <Section title="1. Acceptance of Terms">
            <p>
              By accessing or using NexusPlay, you agree to be bound by these Terms
              of Service. If you do not agree to these terms, please do not use the
              platform.
            </p>
          </Section>

          <Section title="2. Use of Service">
            <p>NexusPlay provides free access to HTML5 browser games. You agree to:</p>
            <ul>
              <li>Use the platform only for lawful purposes</li>
              <li>Not attempt to exploit, hack, or interfere with the platform</li>
              <li>Not use automated tools to scrape or access the platform</li>
              <li>Not redistribute game files or content without permission</li>
            </ul>
          </Section>

          <Section title="3. Intellectual Property">
            <p>
              All games hosted on NexusPlay are the intellectual property of their
              respective developers. The NexusPlay platform, including its design,
              code, and branding, is owned by NexusPlay.
            </p>
            <ul>
              <li>Games are licensed for personal, non-commercial play</li>
              <li>You may not copy, modify, or distribute game files</li>
              <li>Game developers retain all rights to their content</li>
            </ul>
          </Section>

          <Section title="4. User Conduct">
            <p>You agree not to:</p>
            <ul>
              <li>Interfere with other users&apos; experience</li>
              <li>Attempt to access admin or restricted areas</li>
              <li>Upload malicious content or files</li>
              <li>Use the platform to distribute malware or spam</li>
              <li>Reverse engineer or decompile any games</li>
            </ul>
          </Section>

          <Section title="5. Disclaimer of Warranties">
            <p>
              NexusPlay is provided &quot;as is&quot; without warranties of any kind.
              We do not guarantee that games will be available at all times or free
              from errors. We reserve the right to add, remove, or modify games at
              any time.
            </p>
          </Section>

          <Section title="6. Limitation of Liability">
            <p>
              NexusPlay shall not be liable for any indirect, incidental, or
              consequential damages arising from your use of the platform. Our total
              liability is limited to the amount you paid to use the service (which
              is zero for free users).
            </p>
          </Section>

          <Section title="7. Third-Party Content">
            <p>
              Games on NexusPlay may contain third-party content, links, or
              advertisements. We are not responsible for the content or practices
              of third-party services.
            </p>
          </Section>

          <Section title="8. DMCA / Copyright">
            <p>
              If you believe your copyrighted work has been used on NexusPlay without
              authorization, please contact us at{' '}
              <a href="mailto:dmca@nexusplay.com" className="text-brand-400 hover:underline">
                dmca@nexusplay.com
              </a>{' '}
              with details of the claimed infringement.
            </p>
          </Section>

          <Section title="9. Changes to Terms">
            <p>
              We reserve the right to modify these terms at any time. Continued use
              of NexusPlay after changes constitutes acceptance of the updated terms.
            </p>
          </Section>

          <Section title="10. Contact">
            <p>
              For questions about these terms, contact us at{' '}
              <a href="mailto:legal@nexusplay.com" className="text-brand-400 hover:underline">
                legal@nexusplay.com
              </a>
            </p>
          </Section>
        </div>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="text-xl font-semibold text-white mb-3">{title}</h2>
      <div className="text-sm text-white/60 leading-relaxed space-y-3 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1.5 [&_strong]:text-white/80">
        {children}
      </div>
    </section>
  );
}
