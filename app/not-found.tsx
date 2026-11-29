import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowIcon } from "@/components/icons";
import { getDictionary } from "@/lib/i18n";

const t = getDictionary().notFound;

export const metadata = { title: "404", robots: { index: false } };

export default function NotFound() {
  return (
    <div className="wrap pt-16 md:pt-28">
      <p className="mono text-muted">{t.kicker}</p>
      <h1 className="display mt-6 max-w-[14ch] text-[clamp(2.8rem,9vw,7rem)]">{t.title}</h1>
      <p className="lede mt-8 max-w-[30rem] text-muted">{t.body}</p>
      <Button asChild className="mt-10" variant="solid">
        <Link href="/">
          {t.action}
          <ArrowIcon />
        </Link>
      </Button>
    </div>
  );
}
