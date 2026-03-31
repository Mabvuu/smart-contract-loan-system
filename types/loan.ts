export type LoanStatus = "OPEN" | "FUNDED" | "REPAID";

export type Loan = {
  id: number;
  borrower: string;
  lender?: string;
  amount: bigint;
  interestRate: number;
  dueDate: number; // timestamp
  status: LoanStatus;
};