import { useEffect, useState } from "react";
import { useI18n, type Locale } from "@/lib/i18n";
import { CONSENT_OPEN_EVENT, loadAnalytics, readConsent, saveConsent } from "@/lib/consent";

const LABELS: Record<Locale, { region: string; text: string; accept: string; decline: string }> = {
  en: {
    region: "Cookie consent",
    text: "We use cookies for analytics and to measure our ads. They are only set if you accept.",
    accept: "Accept",
    decline: "Decline",
  },
  el: {
    region: "Συγκατάθεση για cookies",
    text: "Χρησιμοποιούμε cookies για στατιστικά και για τη μέτρηση των διαφημίσεών μας. Ενεργοποιούνται μόνο αν τα αποδεχτείτε.",
    accept: "Αποδοχή",
    decline: "Απόρριψη",
  },
  ru: {
    region: "Согласие на cookie",
    text: "Мы используем файлы cookie для аналитики и оценки рекламы. Они включаются только с вашего согласия.",
    accept: "Принять",
    decline: "Отклонить",
  },
  de: {
    region: "Cookie-Einwilligung",
    text: "Wir verwenden Cookies für Statistik und zur Messung unserer Werbung. Sie werden nur gesetzt, wenn Sie zustimmen.",
    accept: "Akzeptieren",
    decline: "Ablehnen",
  },
};

export function ConsentBanner() {
  const { locale } = useI18n();
  const labels = LABELS[locale];
  // Hidden on the server and on first paint; the stored choice is only known in the browser.
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const stored = readConsent();
    if (stored === "granted") loadAnalytics();
    if (stored === null) setOpen(true);

    const reopen = () => setOpen(true);
    window.addEventListener(CONSENT_OPEN_EVENT, reopen);
    return () => window.removeEventListener(CONSENT_OPEN_EVENT, reopen);
  }, []);

  if (!open) return null;

  const choose = (choice: "granted" | "denied") => {
    setOpen(false);
    saveConsent(choice);
  };

  // TODO(owner): link to the privacy policy from this banner once the site has one.
  return (
    <section
      aria-label={labels.region}
      className="fixed inset-x-3 bottom-20 z-50 rounded-2xl border border-border bg-card p-4 shadow-elegant md:inset-x-auto md:bottom-6 md:left-6 md:max-w-sm md:p-5"
    >
      <p className="text-sm leading-relaxed text-foreground">{labels.text}</p>
      <div className="mt-3 flex gap-2">
        <button
          type="button"
          onClick={() => choose("denied")}
          className="flex-1 rounded-full border border-navy px-4 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-secondary"
        >
          {labels.decline}
        </button>
        <button
          type="button"
          onClick={() => choose("granted")}
          className="flex-1 rounded-full border border-navy bg-navy px-4 py-2.5 text-sm font-semibold text-[color:var(--navy-foreground)] transition-opacity hover:opacity-90"
        >
          {labels.accept}
        </button>
      </div>
    </section>
  );
}
