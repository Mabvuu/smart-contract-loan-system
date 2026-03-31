export const LOAN_ABI = [
  {
    type: "function",
    name: "createLoan",
    stateMutability: "nonpayable",
    inputs: [
      { name: "amount", type: "uint256" },
      { name: "interestRate", type: "uint256" },
      { name: "dueDate", type: "uint256" },
    ],
    outputs: [],
  },
  {
    type: "function",
    name: "fundLoan",
    stateMutability: "payable",
    inputs: [{ name: "loanId", type: "uint256" }],
    outputs: [],
  },
  {
    type: "function",
    name: "repayLoan",
    stateMutability: "payable",
    inputs: [{ name: "loanId", type: "uint256" }],
    outputs: [],
  },
  {
    type: "function",
    name: "getLoans",
    stateMutability: "view",
    inputs: [],
    outputs: [
      {
        components: [
          { name: "id", type: "uint256" },
          { name: "borrower", type: "address" },
          { name: "lender", type: "address" },
          { name: "amount", type: "uint256" },
          { name: "interestRate", type: "uint256" },
          { name: "dueDate", type: "uint256" },
          { name: "repaid", type: "bool" },
        ],
        type: "tuple[]",
      },
    ],
  },
];