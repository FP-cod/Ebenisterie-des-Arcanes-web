'use client';

import { useLocale } from 'next-intl';
import { useRouter, usePathname } from 'next/navigation';
import { locales, localeNames, type Locale } from '@/i18n/config';

export default function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathnname = usePathname();

  const switchLocale = (newLocale: Locale) => {
    const segments = pathnname.split('/').filter(Boolean);
    if (locales.includes(segments[0] as Locale)) {
      segments[0] = newLocale;
    } else {
      segments.unshift(newLocale);
    }
    router.push('/' + segments.join('/'));
  };

  return (
    <div className="flex gap-3 text-xs tracking-widest uppercase">
      {locales.map((l) => (
        <button
          key={l}
          onClick={() => switchLocale(l)}
          className={l === locale ? 'text-[var(--accent)]' : 'text-[var(--muted)] hover:text-[var(--text)] transition-colors'}
        >
          {localeNames[l]}
        </button>
      ))}
    </div>
  );
}