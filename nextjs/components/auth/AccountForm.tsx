"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";

type Step = "email" | "code" | "authenticated";
type ApiResponse = { ok?: boolean; email?: string; returnTo?: string; message?: string; error?: string };

function safeClientPath(value: string | null) {
  return value && value.startsWith("/") && !value.startsWith("//") && !value.includes("\\") ? value : "/";
}

export function AccountForm() {
  const [step, setStep] = useState<Step>("email");
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [returnTo, setReturnTo] = useState("/");

  useEffect(() => {
    const destination = new URLSearchParams(window.location.search).get("returnTo");
    setReturnTo(safeClientPath(destination));
    fetch("/api/auth/session", { cache: "no-store" })
      .then((response) => response.ok ? response.json() as Promise<ApiResponse> : Promise.resolve({} as ApiResponse))
      .then((session) => {
        if (session.email) {
          setEmail(session.email);
          setStep("authenticated");
        }
      })
      .catch(() => undefined);
  }, []);

  async function requestCode(event?: FormEvent<HTMLFormElement>) {
    event?.preventDefault();
    setBusy(true);
    setError("");
    setMessage("");
    try {
      const response = await fetch("/api/auth/request-code", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const body = await response.json() as ApiResponse;
      if (!response.ok) throw new Error(body.error ?? "We could not send a code right now.");
      setStep("code");
      setMessage(body.message ?? "Check your email for a verification code.");
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "We could not send a code right now.");
    } finally {
      setBusy(false);
    }
  }

  async function verifyCode(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/auth/verify-code", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email, code, returnTo }),
      });
      const body = await response.json() as ApiResponse;
      if (!response.ok || !body.ok) throw new Error(body.error ?? "That code is invalid or has expired.");
      window.location.assign(safeClientPath(body.returnTo ?? returnTo));
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "That code is invalid or has expired.");
    } finally {
      setBusy(false);
    }
  }

  async function signOut() {
    setBusy(true);
    await fetch("/api/auth/sign-out", { method: "POST" }).catch(() => undefined);
    setCode("");
    setStep("email");
    setBusy(false);
    setMessage("You have signed out.");
  }

  if (step === "authenticated") {
    return <section className="border border-ink bg-white p-6 sm:p-8" aria-labelledby="account-heading">
      <p className="index-label text-cobalt">Your account</p>
      <h1 id="account-heading" className="mt-3 text-5xl">You’re signed in.</h1>
      <p className="mt-4 text-sm text-muted">Signed in as {email}.</p>
      <button type="button" onClick={signOut} disabled={busy} className="btn-brand mt-8 border border-ink px-5 py-3 text-xs hover:bg-citron disabled:opacity-60">
        {busy ? "Signing out…" : "Sign out"}
      </button>
    </section>;
  }

  return <section className="border border-ink bg-white p-6 sm:p-8" aria-labelledby="account-heading">
    <p className="index-label text-cobalt">Customer account</p>
    <h1 id="account-heading" className="mt-3 text-5xl">{step === "email" ? "Sign in or create an account" : "Check your email"}</h1>
    <p className="mt-4 max-w-xl text-sm leading-6 text-muted">
      {step === "email" ? "Enter your email and we’ll send a six-digit verification code. New customers are registered automatically—no password required." : `Enter the six-digit verification code sent to ${email}. It expires in 10 minutes.`}
    </p>

    <div className="mt-6 min-h-6 text-sm" aria-live="polite">
      {message ? <p className="text-success">{message}</p> : null}
      {error ? <p className="text-danger">{error}</p> : null}
    </div>

    {step === "email" ? <form onSubmit={requestCode} className="mt-2 max-w-md space-y-4">
      <label className="grid gap-2 text-sm font-bold" htmlFor="account-email">
        Email address
        <input id="account-email" type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} className="h-12 border border-ink bg-paper px-3" />
      </label>
      <button type="submit" disabled={busy} className="btn-brand bg-cobalt px-5 py-3 text-xs text-white hover:bg-ink disabled:opacity-60">
        {busy ? "Sending…" : "Email me a code"}
      </button>
    </form> : <form onSubmit={verifyCode} className="mt-2 max-w-md space-y-4">
      <label className="grid gap-2 text-sm font-bold" htmlFor="verification-code">
        Six-digit verification code
        <input id="verification-code" type="text" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}" maxLength={6} required value={code} onChange={(event) => setCode(event.target.value.replace(/\D/g, "").slice(0, 6))} className="h-12 border border-ink bg-paper px-3 tracking-[0.3em]" />
      </label>
      <div className="flex flex-wrap gap-3">
        <button type="submit" disabled={busy || code.length !== 6} className="btn-brand bg-cobalt px-5 py-3 text-xs text-white hover:bg-ink disabled:opacity-60">
          {busy ? "Verifying…" : "Continue"}
        </button>
        <button type="button" disabled={busy} onClick={() => requestCode()} className="btn-brand border border-ink px-5 py-3 text-xs hover:bg-citron disabled:opacity-60">Resend code</button>
        <button type="button" disabled={busy} onClick={() => { setCode(""); setStep("email"); setMessage(""); setError(""); }} className="text-xs font-bold uppercase tracking-[0.08em] underline underline-offset-4">Use a different email</button>
      </div>
    </form>}

    <p className="mt-8 max-w-xl text-xs leading-5 text-muted">By continuing, you agree to our <Link className="underline underline-offset-2" href="/terms">Terms</Link> and acknowledge our <Link className="underline underline-offset-2" href="/privacy">Privacy Policy</Link>. Account access does not subscribe you to marketing email.</p>
  </section>;
}
