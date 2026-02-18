import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'NexusPlay privacy policy — how we collect, use, and protect your data.',
};

export default function PrivacyPage() {
  return (
    <div className="pt-24 pb-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-white mb-2">Privacy Policy</h1>
        <p className="text-sm text-white/40 mb-8">Last updated: February 2026</p>

        <div className="prose-custom space-y-8">
          <Section title="1. Information We Collect">
            <p>
              NexusPlay is designed to let you play games without requiring an account.
              We collect minimal data to improve your experience:
            </p>
            <ul>
              <li><strong>Usage Data:</strong> Pages visited, games played, time spent, and device/browser type (collected anonymously via analytics).</li>
              <li><strong>Local Storage:</strong> Your recently played games and favorites are stored locally on your device and never sent to our servers.</li>
              <li><strong>Cookies:</strong> We use essential cookies for site functionality and optional analytics cookies with your consent.</li>
            </ul>
          </Section>

          <Section title="2. How We Use Your Information">
            <ul>
              <li>To provide and maintain the platform</li>
              <li>To analyze usage patterns and improve game recommendations</li>
              <li>To detect and prevent technical issues</li>
              <li>To serve relevant advertisements (if applicable)</li>
            </ul>
          </Section>

          <Section title="3. Data Sharing">
            <p>
              We do not sell your personal information. We may share anonymized,
              aggregated data with:
            </p>
            <ul>
              <li>Analytics providers (e.g., Google Analytics) to understand usage patterns</li>
              <li>Advertising partners to serve relevant ads</li>
              <li>Law enforcement when required by law</li>
            </ul>
          </Section>

          <Section title="4. Data Retention">
            <p>
              Analytics data is retained for 26 months. Local storage data persists
              on your device until you clear your browser data.
            </p>
          </Section>

          <Section title="5. Your Rights">
            <ul>
              <li>Clear your local storage data at any time through your browser settings</li>
              <li>Opt out of analytics tracking via browser &quot;Do Not Track&quot; settings</li>
              <li>Request deletion of any data we may have collected</li>
              <li>Access information about what data we collect</li>
            </ul>
          </Section>

          <Section title="6. Children&apos;s Privacy">
            <p>
              NexusPlay is a general audience platform. We do not knowingly collect
              personal information from children under 13. If you believe a child has
              provided us with personal data, please contact us.
            </p>
          </Section>

          <Section title="7. Changes to This Policy">
            <p>
              We may update this privacy policy from time to time. Changes will be
              posted on this page with an updated revision date.
            </p>
          </Section>

          <Section title="8. Contact">
            <p>
              For privacy-related questions, contact us at{' '}
              <a href="mailto:privacy@nexusplay.com" className="text-brand-400 hover:underline">
                privacy@nexusplay.com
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
