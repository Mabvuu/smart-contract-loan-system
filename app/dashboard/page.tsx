"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

type MyLoan = {
  id: number;
  role: "BORROWER" | "LENDER";
  amount: string;
  interestRate: string;
  dueDate: string;
  status: "OPEN" | "FUNDED" | "REPAID";
};

const initialLoans: MyLoan[] = [
  {
    id: 1,
    role: "BORROWER",
    amount: "0.50 ETH",
    interestRate: "10",
    dueDate: "2026-04-20",
    status: "FUNDED",
  },
  {
    id: 2,
    role: "BORROWER",
    amount: "0.20 ETH",
    interestRate: "7",
    dueDate: "2026-04-08",
    status: "OPEN",
  },
  {
    id: 3,
    role: "LENDER",
    amount: "1.20 ETH",
    interestRate: "15",
    dueDate: "2026-05-10",
    status: "FUNDED",
  },
  {
    id: 4,
    role: "LENDER",
    amount: "0.30 ETH",
    interestRate: "8",
    dueDate: "2026-04-05",
    status: "REPAID",
  },
];

export default function DashboardPage() {
  const [loans, setLoans] = useState<MyLoan[]>(initialLoans);
  const [message, setMessage] = useState("");

  const borrowerLoans = useMemo(
    () => loans.filter((loan) => loan.role === "BORROWER"),
    [loans]
  );

  const lenderLoans = useMemo(
    () => loans.filter((loan) => loan.role === "LENDER"),
    [loans]
  );

  function handleRepay(id: number) {
    setLoans((prev) =>
      prev.map((loan) =>
        loan.id === id ? { ...loan, status: "REPAID" } : loan
      )
    );
    setMessage(`Loan #${id} marked as repaid. Contract repay action comes next.`);
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm text-slate-400">My Loans</p>
            <h1 className="text-3xl font-bold">Borrowed and Funded Loans</h1>
          </div>

          <div className="flex gap-3">
            <Link
              href="/"
              className="rounded-xl border border-slate-700 px-4 py-2 text-sm hover:bg-slate-900"
            >
              Home
            </Link>
            <Link
              href="/borrow"
              className="rounded-xl border border-slate-700 px-4 py-2 text-sm hover:bg-slate-900"
            >
              Borrow
            </Link>
            <Link
              href="/lend"
              className="rounded-xl border border-slate-700 px-4 py-2 text-sm hover:bg-slate-900"
            >
              Lend
            </Link>
          </div>
        </div>

        {message ? (
          <div className="mb-6 rounded-xl border border-emerald-800 bg-emerald-950/40 px-4 py-3 text-sm text-emerald-300">
            {message}
          </div>
        ) : null}

        <div className="grid gap-6 lg:grid-cols-2">
          <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-semibold">Loans I Created</h2>
              <span className="text-sm text-slate-400">
                {borrowerLoans.length} total
              </span>
            </div>

            <div className="space-y-4">
              {borrowerLoans.map((loan) => (
                <div
                  key={loan.id}
                  className="rounded-xl border border-slate-800 bg-slate-950/70 p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="font-semibold">Loan #{loan.id}</h3>
                    <span className="rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-xs text-slate-300">
                      {loan.status}
                    </span>
                  </div>

                  <div className="mt-3 grid gap-2 text-sm text-slate-300 sm:grid-cols-3">
                    <p>Amount: {loan.amount}</p>
                    <p>Interest: {loan.interestRate}%</p>
                    <p>Due: {loan.dueDate}</p>
                  </div>

                  <div className="mt-4">
                    <button
                      onClick={() => handleRepay(loan.id)}
                      disabled={loan.status !== "FUNDED"}
                      className="rounded-xl bg-white px-4 py-2 font-medium text-slate-950 transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {loan.status === "FUNDED" ? "Repay Loan" : "Repay Unavailable"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-semibold">Loans I Funded</h2>
              <span className="text-sm text-slate-400">
                {lenderLoans.length} total
              </span>
            </div>

            <div className="space-y-4">
              {lenderLoans.map((loan) => (
                <div
                  key={loan.id}
                  className="rounded-xl border border-slate-800 bg-slate-950/70 p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="font-semibold">Loan #{loan.id}</h3>
                    <span className="rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-xs text-slate-300">
                      {loan.status}
                    </span>
                  </div>

                  <div className="mt-3 grid gap-2 text-sm text-slate-300 sm:grid-cols-3">
                    <p>Amount: {loan.amount}</p>
                    <p>Interest: {loan.interestRate}%</p>
                    <p>Due: {loan.dueDate}</p>
                  </div>

                  <p className="mt-4 text-sm text-slate-400">
                    This section will later show on-chain lender activity and
                    repayment results.
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}