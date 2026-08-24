import type { Metadata } from "next";
import { AccountForm } from "@/components/auth/AccountForm";

export const metadata: Metadata = {
  title: "Account",
  description: "Sign in to your Espina Trade customer account with an email verification code.",
  robots: { index: false, follow: false },
};

export default function AccountPage() {
  return <div className="site-shell grid py-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-12 lg:py-20">
    <aside className="mb-8 border-t border-ink pt-4 lg:mb-0">
      <p className="index-label">Espina Trade</p>
      <p className="mt-3 max-w-xs text-sm leading-6 text-muted">An account is optional. You can still shop and check out as a guest.</p>
    </aside>
    <AccountForm />
  </div>;
}
