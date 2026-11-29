import type { Dictionary } from "@/content/dictionaries/en";

export function SiteFooter({ t }: { t: Dictionary["footer"] }) {
  return (
    <footer className="wrap mt-24 pb-10 pt-8 md:mt-32">
      <div className="rule-t grid gap-x-8 gap-y-3 pt-5 md:grid-cols-12">
        <p className="mono md:col-span-2">{t.colophon}</p>
        <div className="mono-sm text-muted md:col-span-6 md:col-start-3">
          <p>{t.typeset}</p>
          <p>{t.built}</p>
        </div>
        <p className="mono-sm text-muted md:col-span-3 md:col-start-10 md:text-right">
          {t.rights}
        </p>
      </div>
    </footer>
  );
}
