import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { categories, siteConfig } from "@/config/site";
import { PaymentMarks } from "@/components/layout/PaymentMarks";

const supportLinks = [
  { label: "About", href: "/about" },
  { label: "Shipping", href: "/shipping" },
  { label: "Returns", href: "/returns" },
];

const legalLinks = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Health disclaimer", href: "/disclaimer" },
  { label: "Accessibility", href: "/accessibility" },
];

export function Footer() {
  return (
    <footer className="mt-auto border-t border-ink bg-ink text-white">
      <div className="site-shell grid items-start gap-10 py-12 md:py-14 lg:grid-cols-[0.95fr_1.55fr] lg:gap-0 lg:py-14">
        <div className="lg:border-r lg:border-white/20 lg:pr-12">
          <Link
            href="/"
            className="font-display text-5xl leading-none tracking-[-0.045em] hover:text-citron sm:text-6xl"
          >
            Espina Trade
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-6 text-white/70">
            A practical directory of 120 supplements, organized to make comparison less complicated.
          </p>
          <address className="mt-7 space-y-1 text-sm leading-6 not-italic text-white/70">
            <p className="font-semibold text-white">{siteConfig.legal.companyName}</p>
            <p>{siteConfig.address.street}</p>
            <p>
              {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}
            </p>
            <a className="hover:text-citron" href={`tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`}>
              {siteConfig.phone}
            </a>
          </address>
          <a
            href={`mailto:${siteConfig.email}?subject=Espina Trade%20updates`}
            className="mt-6 inline-flex items-center gap-2 border-b border-citron pb-1 text-xs font-bold uppercase tracking-[0.12em] text-citron"
          >
            Request occasional updates
            <ArrowUpRight aria-hidden="true" size={15} />
          </a>
        </div>

        <div className="grid grid-cols-2 items-start gap-x-8 gap-y-10 border-t border-white/20 pt-10 sm:grid-cols-[2fr_1fr_1fr] lg:border-t-0 lg:pl-12 lg:pt-0">
          <div className="col-span-2 sm:col-span-1">
            <h2 className="index-label text-white/55">Shop by need</h2>
            <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {categories.map((category) => (
                <li key={category.slug}>
                  <Link
                    href={`/shop?cat=${category.slug}`}
                    className="text-[15px] font-medium leading-5 hover:text-citron"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="index-label text-white/55">Support</h2>
            <ul className="mt-4 space-y-2.5">
              {supportLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-[15px] leading-5 hover:text-citron">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="index-label text-white/55">Legal</h2>
            <ul className="mt-4 space-y-2.5">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-[15px] leading-5 hover:text-citron">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/25">
        <div className="site-shell grid gap-5 py-5 text-[11px] text-white/55 md:grid-cols-[1fr_auto_1fr] md:items-center">
          <p>© {new Date().getFullYear()} {siteConfig.legal.companyName}</p>
          <PaymentMarks />
          <a className="hover:text-citron md:justify-self-end" href={`mailto:${siteConfig.email}`}>
            {siteConfig.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
