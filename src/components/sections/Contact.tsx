import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Terminal,
} from 'lucide-react';
import { PORTFOLIO, type SocialLink } from '@/data/portfolio';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { useDeviceCapability } from '@/hooks/useDeviceCapability';

function SocialIcon({ id }: { id: SocialLink['id'] }) {
  switch (id) {
    case 'linkedin':
      return <Linkedin className="h-5 w-5" />;
    case 'github':
      return <Github className="h-5 w-5" />;
    case 'leetcode':
      return <Code2 className="h-5 w-5" />;
    case 'hackerrank':
      return <Terminal className="h-5 w-5" />;
  }
}

async function copyTextWithFallback(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // fall through to execCommand fallback
    }
  }
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '-9999px';
    textarea.style.left = '-9999px';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    textarea.setSelectionRange(0, text.length);
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function Contact() {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number>(0);
  const { reducedMotion } = useDeviceCapability();

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const email = PORTFOLIO.profile.email;
  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`;
  // Keep raw unencoded @ for readability/exact URL match if someone inspects href
  const gmailHref =
    email === 'kaushikrekhapc@gmail.com'
      ? 'https://mail.google.com/mail/?view=cm&fs=1&to=kaushikrekhapc@gmail.com'
      : gmailComposeUrl;

  const handleCopyEmail = async () => {
    const ok = await copyTextWithFallback(email);
    if (ok) {
      setCopied(true);
      if (timerRef.current) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const reveal = reducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.2 },
        transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
      };

  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="06 / Contact"
          title="Let's build something meaningful."
          description="Open to AI/ML and Software Engineering internship opportunities. Reach out via email or connect below."
        />

        <motion.div {...reveal} className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Primary email card */}
          <SpotlightCard className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6">
            <div>
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--accent)]/35 bg-[var(--accent-soft)] text-[var(--accent)]">
                <Mail className="h-5 w-5" />
              </span>
              <h3 className="mt-5 font-display text-2xl font-semibold text-[var(--text)]">
                Email directly
              </h3>

              {/* Click-to-copy email address */}
              <div className="mt-3 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  title="Click to copy email address"
                  aria-label={`Copy email address ${email}`}
                  className="group inline-flex max-w-full cursor-pointer items-center gap-2 rounded-lg border border-transparent py-1 pr-2 text-left font-mono text-sm text-[var(--accent)] transition-colors hover:border-[var(--accent)]/30 hover:bg-[var(--accent-soft)] sm:text-base"
                >
                  <span className="break-all underline decoration-[var(--accent)]/40 underline-offset-4 group-hover:decoration-[var(--accent)]">
                    {email}
                  </span>
                  {copied ? (
                    <Check className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                  ) : (
                    <Copy className="h-4 w-4 shrink-0 opacity-65 transition-opacity group-hover:opacity-100" />
                  )}
                </button>

                {copied && (
                  <span
                    role="status"
                    aria-live="polite"
                    className="inline-flex items-center gap-1 rounded-full border border-[var(--accent)]/40 bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--accent)]"
                  >
                    Copied
                  </span>
                )}
              </div>

              <p className="mt-2 text-sm text-[var(--muted)]">{PORTFOLIO.profile.location}</p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <MagneticButton>
                <a
                  href={gmailHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-[var(--text)] px-5 text-sm font-semibold text-[var(--bg)] transition-opacity hover:opacity-90"
                >
                  <ExternalLink className="h-4 w-4" />
                  Open in Gmail
                </a>
              </MagneticButton>

              <a
                href={`mailto:${email}`}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-5 text-sm font-medium text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <Mail className="h-4 w-4" />
                Open in mail app
              </a>

              <a
                href={PORTFOLIO.profile.resumeUrl}
                download={PORTFOLIO.profile.resumeFileName}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface-muted)] px-5 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)]"
              >
                <Download className="h-4 w-4" />
                Resume
              </a>
            </div>
          </SpotlightCard>

          {/* Profiles grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
            {PORTFOLIO.socials.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block h-full"
              >
                <SpotlightCard className="flex h-full flex-col justify-between p-5 transition-colors group-hover:border-[var(--accent)]/45">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] text-[var(--text-secondary)] transition-colors group-hover:text-[var(--accent)]">
                      <SocialIcon id={social.id} />
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[var(--muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]" />
                  </div>
                  <div className="mt-5">
                    <p className="font-display text-base font-semibold text-[var(--text)]">
                      {social.label}
                    </p>
                    <p className="mt-0.5 truncate font-mono text-xs text-[var(--muted)]">
                      {social.handle}
                    </p>
                  </div>
                </SpotlightCard>
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
