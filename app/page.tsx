"use client";

import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <section className="mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 py-16">
        <div className="max-w-3xl">
          <p className="mb-3 inline-flex rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-sm text-slate-300">
            Smart Contract Loan System MVP
          </p>

          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Borrow. Fund. Repay.
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
            Simple MVP for on-chain loan requests using Next.js, Solidity,
            Remix, wagmi, viem, RainbowKit, and Supabase.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/borrow"
              className="rounded-xl bg-white px-5 py-3 font-medium text-slate-950 transition hover:opacity-90"
            >
              Borrower Dashboard
            </Link>

            <Link
              href="/lend"
              className="rounded-xl border border-slate-700 px-5 py-3 font-medium text-white transition hover:bg-slate-900"
            >
              Lender Dashboard
            </Link>

            <Link
              href="/dashboard"
              className="rounded-xl border border-slate-700 px-5 py-3 font-medium text-white transition hover:bg-slate-900"
            >
              My Loans
            </Link>
          </div>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
            <h2 className="text-lg font-semibold">1. Borrower creates loan</h2>
            <p className="mt-2 text-sm text-slate-300">
              Add amount, interest, due date, and collateral note.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
            <h2 className="text-lg font-semibold">2. Lender funds loan</h2>
            <p className="mt-2 text-sm text-slate-300">
              View open requests and fund directly from wallet.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
            <h2 className="text-lg font-semibold">3. Borrower repays loan</h2>
            <p className="mt-2 text-sm text-slate-300">
              Track funded loans and repay before the due date.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}