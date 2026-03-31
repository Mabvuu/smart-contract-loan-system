"use client";

import Link from "next/link";
import { useState } from "react";

type LoanRequest = {
  id: number;
  borrower: string;
  amount: string;
  interestRate: string;
  dueDate: string;
  collateralNote: string;
  status: "OPEN" | "FUNDED";
};

const initialLoans: LoanRequest[] = [
  {
    id: 1,
    borrower: "0xA1b2...9F0e",
    amount: "0.50 ETH",
    interestRate: "10",
    dueDate: "2026-04-20",
    collateralNote: "Laptop + salary guarantee",
    status: "OPEN",
  },
  {
    id: 2,
    borrower: "0x8cd3...2E11",
    amount: "1.20 ETH",
    interestRate: "15",
    dueDate: "2026-05-10",
    collateralNote: "Phone inventory stock",
    status: "OPEN",
  },
  {
    id: 3,
    borrower: "0x77D1...44Ab",
    amount: "0.30 ETH",
    interestRate: "8",
    dueDate: "2026-04-05",
    collateralNote: "Freelance income pledge",
    status: "FUNDED",
  },
];

export default function LendPage() {
  const [loans, setLoans] = useState<LoanRequest[]>(initialLoans);
  const [message, setMessage] = useState("");

  function handleFundLoan(id: number) {
    setLoans((prev) =>
      prev.map((loan) =>
        loan.id === id ? { ...loan, status: "FUNDED" } : loan
      )
    );
    setMessage(`Loan #${id} marked as funded. Contract funding comes next.`);
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm text-slate-400">Lender Dashboard</p>
            <h1 className="text-3xl font-bold">Open Loan Requests</h1>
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

        <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-xl font-semibold">Available Requests</h2>
            <span className="text-sm text-slate-400">
              {loans.filter((loan) => loan.status === "OPEN").length} open
            </span>
          </div>

          {message ? (
            <div className="mb-5 rounded-xl border border-emerald-800 bg-emerald-950/40 px-4 py-3 text-sm text-emerald-300">
              {message}
            </div>
          ) : null}

          <div className="space-y-4">
            {loans.map((loan) => (
              <div
                key={loan.id}
                className="rounded-xl border border-slate-800 bg-slate-950/70 p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-semibold">Loan #{loan.id}</h3>
                    <p className="text-sm text-slate-400">
                      Borrower: {loan.borrower}
                    </p>
                  </div>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                      loan.status === "OPEN"
                        ? "border border-amber-700/50 bg-amber-950 text-amber-300"
                        : "border border-emerald-700/50 bg-emerald-950 text-emerald-300"
                    }`}
                  >
                    {loan.status}
                  </span>
                </div>

                <div className="mt-4 grid gap-3 text-sm text-slate-300 sm:grid-cols-2 lg:grid-cols-4">
                  <div className="rounded-lg border border-slate-800 bg-slate-900 p-3">
                    Amount
                    <div className="mt-1 font-semibold text-white">
                      {loan.amount}
                    </div>
                  </div>
                  <div className="rounded-lg border border-slate-800 bg-slate-900 p-3">
                    Interest
                    <div className="mt-1 font-semibold text-white">
                      {loan.interestRate}%
                    </div>
                  </div>
                  <div className="rounded-lg border border-slate-800 bg-slate-900 p-3">
                    Due Date
                    <div className="mt-1 font-semibold text-white">
                      {loan.dueDate}
                    </div>
                  </div>
                  <div className="rounded-lg border border-slate-800 bg-slate-900 p-3">
                    Collateral
                    <div className="mt-1 font-semibold text-white">
                      {loan.collateralNote}
                    </div>
                  </div>
                </div>

                <div className="mt-5">
                  <button
                    onClick={() => handleFundLoan(loan.id)}
                    disabled={loan.status === "FUNDED"}
                    className="rounded-xl bg-white px-5 py-3 font-medium text-slate-950 transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {loan.status === "FUNDED" ? "Already Funded" : "Fund Loan"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}