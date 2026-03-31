"use client";

import Link from "next/link";
import { FormEvent, useMemo, useState } from "react";

type DraftLoan = {
  id: string;
  amount: string;
  interestRate: string;
  dueDate: string;
  collateralNote: string;
  status: "OPEN";
  createdAt: string;
};

export default function BorrowPage() {
  const [amount, setAmount] = useState("");
  const [interestRate, setInterestRate] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [collateralNote, setCollateralNote] = useState("");
  const [success, setSuccess] = useState("");
  const [drafts, setDrafts] = useState<DraftLoan[]>([]);

  const isDisabled = useMemo(() => {
    return !amount || !interestRate || !dueDate || !collateralNote;
  }, [amount, interestRate, dueDate, collateralNote]);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const newLoan: DraftLoan = {
      id: crypto.randomUUID(),
      amount,
      interestRate,
      dueDate,
      collateralNote,
      status: "OPEN",
      createdAt: new Date().toISOString(),
    };

    setDrafts((prev) => [newLoan, ...prev]);
    setSuccess("Loan request draft created. Contract write comes next.");

    setAmount("");
    setInterestRate("");
    setDueDate("");
    setCollateralNote("");
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm text-slate-400">Borrower Dashboard</p>
            <h1 className="text-3xl font-bold">Create Loan Request</h1>
          </div>

          <div className="flex gap-3">
            <Link
              href="/"
              className="rounded-xl border border-slate-700 px-4 py-2 text-sm hover:bg-slate-900"
            >
              Home
            </Link>
            <Link
              href="/dashboard"
              className="rounded-xl border border-slate-700 px-4 py-2 text-sm hover:bg-slate-900"
            >
              My Loans
            </Link>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
            <h2 className="text-xl font-semibold">New Loan</h2>
            <p className="mt-2 text-sm text-slate-400">
              For now this page prepares the loan request UI before wallet and
              contract integration.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div>
                <label className="mb-2 block text-sm text-slate-300">
                  Loan Amount
                </label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="e.g. 0.5 ETH"
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 outline-none placeholder:text-slate-500 focus:border-slate-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-slate-300">
                  Interest Rate (%)
                </label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={interestRate}
                  onChange={(e) => setInterestRate(e.target.value)}
                  placeholder="e.g. 10"
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 outline-none placeholder:text-slate-500 focus:border-slate-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-slate-300">
                  Repayment Date
                </label>
                <input
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-slate-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-slate-300">
                  Collateral Note
                </label>
                <textarea
                  value={collateralNote}
                  onChange={(e) => setCollateralNote(e.target.value)}
                  rows={4}
                  placeholder="Describe the collateral or guarantee"
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 outline-none placeholder:text-slate-500 focus:border-slate-500"
                />
              </div>

              <button
                type="submit"
                disabled={isDisabled}
                className="rounded-xl bg-white px-5 py-3 font-medium text-slate-950 transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Create Loan Request
              </button>

              {success ? (
                <p className="text-sm text-emerald-400">{success}</p>
              ) : null}
            </form>
          </section>

          <aside className="space-y-6">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
              <h3 className="text-lg font-semibold">Next contract action</h3>
              <p className="mt-2 text-sm text-slate-400">
                This submit button will later call your smart contract
                create-loan function.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
              <h3 className="text-lg font-semibold">Fields planned</h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-300">
                <li>• Amount</li>
                <li>• Interest rate</li>
                <li>• Due date</li>
                <li>• Collateral note</li>
                <li>• Borrower wallet address</li>
              </ul>
            </div>
          </aside>
        </div>

        <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-semibold">Recent Draft Loans</h2>
            <span className="text-sm text-slate-400">{drafts.length} total</span>
          </div>

          {drafts.length === 0 ? (
            <p className="text-sm text-slate-400">No loan drafts yet.</p>
          ) : (
            <div className="space-y-4">
              {drafts.map((loan) => (
                <div
                  key={loan.id}
                  className="rounded-xl border border-slate-800 bg-slate-950/70 p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="font-medium">Amount: {loan.amount}</p>
                    <span className="rounded-full border border-emerald-700/50 bg-emerald-950 px-3 py-1 text-xs text-emerald-300">
                      {loan.status}
                    </span>
                  </div>

                  <div className="mt-3 grid gap-2 text-sm text-slate-300 sm:grid-cols-3">
                    <p>Interest: {loan.interestRate}%</p>
                    <p>Due: {loan.dueDate}</p>
                    <p>Created: {new Date(loan.createdAt).toLocaleString()}</p>
                  </div>

                  <p className="mt-3 text-sm text-slate-400">
                    Collateral: {loan.collateralNote}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}