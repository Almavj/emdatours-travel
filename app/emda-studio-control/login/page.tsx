"use client";

import { FormEvent, useState } from "react";
import { ArrowRight, LockKeyhole } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";

export default function StudioLoginPage() {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setLoading(true); setError("");
    const form = new FormData(event.currentTarget);
    try {
      const response = await fetch("/api/admin-login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: form.get("email"), password: form.get("password") }) });
      const data = await response.json();
      if (response.ok) window.location.href = "/emda-studio-control";
      else setError(data.error || "Access denied.");
    } catch {
      setError("Login service is temporarily unavailable.");
    } finally {
      setLoading(false);
    }
  }
  return <main className="grain flex min-h-screen items-center justify-center bg-[#090B0A] px-6"><div className="w-full max-w-md"><BrandMark /><div className="mt-16 border border-[#D4A338]/30 bg-[#101411] p-7 md:p-10"><div className="flex h-11 w-11 items-center justify-center border border-[#D4A338]/50 text-[#D4A338]"><LockKeyhole size={18} /></div><div className="eyebrow mt-8">Restricted studio access</div><h1 className="display mt-4 text-5xl leading-none text-[#F5EFE4]">Enter the<br /><em>field office.</em></h1><p className="mt-5 text-sm leading-7 text-[#F5EFE4]/45">This doorway is for the Emda team only. Use your pre-authorized studio credentials.</p><form onSubmit={submit} className="mt-9 space-y-6"><label className="block"><span className="eyebrow text-[#F5EFE4]/45">Email</span><input name="email" type="email" required className="mt-3 w-full border-b border-[#F5EFE4]/20 bg-transparent py-3 text-sm text-[#F5EFE4] outline-none focus:border-[#D4A338]" placeholder="studio@emdatoursandtravels.com" /></label><label className="block"><span className="eyebrow text-[#F5EFE4]/45">Password</span><input name="password" type="password" required className="mt-3 w-full border-b border-[#F5EFE4]/20 bg-transparent py-3 text-sm text-[#F5EFE4] outline-none focus:border-[#D4A338]" placeholder="••••••••••••" /></label>{error && <div className="border border-[#C45B33]/50 bg-[#C45B33]/10 p-3 text-xs text-[#F5EFE4]/75">{error}</div>}<button disabled={loading} className="flex w-full items-center justify-center gap-3 bg-[#D4A338] px-5 py-4 text-[10px] uppercase tracking-[.2em] text-[#090B0A] disabled:opacity-50">{loading ? "Checking access…" : "Open studio"}<ArrowRight size={15} /></button></form></div><div className="mt-5 text-center mono text-[9px] uppercase tracking-[.13em] text-[#F5EFE4]/25">EMDA / PRIVATE / KENYA</div></div></main>;
}
