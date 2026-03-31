"use client";

import Link from "next/link";
import { ConnectButton } from "@rainbow-me/rainbowkit";

export default function Navbar() {
  return (
    <header className="border-b border-slate-800 bg-slate-950/95">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-lg font-bold text-white">
          Loan MVP
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          <Link href="/" className="text-sm text-slate-300 hover:text-white">
            Home
          </Link>
          <Link href="/borrow" className="text-sm text-slate-300 hover:text-white">
            Borrow
          </Link>
          <Link href="/lend" className="text-sm text-slate-300 hover:text-white">
            Lend
          </Link>
          <Link
            href="/dashboard"
            className="text-sm text-slate-300 hover:text-white"
          >
            Dashboard
          </Link>
        </nav>

        <ConnectButton />
      </div>
    </header>
  );
}