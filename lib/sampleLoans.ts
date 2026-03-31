import { Loan } from "@/types/loan";

export const sampleLoans: Loan[] = [
  {
    id: 1,
    borrower: "0x123...",
    lender: undefined,
    amount: BigInt(500000000000000000), // 0.5 ETH
    interestRate: 10,
    dueDate: 1714000000,
    status: "OPEN",
  },
];