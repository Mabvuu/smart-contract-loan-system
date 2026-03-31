// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract LoanSystem {
    enum LoanStatus {
        OPEN,
        FUNDED,
        REPAID
    }

    struct Loan {
        uint256 id;
        address borrower;
        address lender;
        uint256 amount;
        uint256 interestRate;
        uint256 dueDate;
        LoanStatus status;
    }

    uint256 public loanCount;
    Loan[] public loans;

    event LoanCreated(
        uint256 indexed loanId,
        address indexed borrower,
        uint256 amount,
        uint256 interestRate,
        uint256 dueDate
    );

    event LoanFunded(
        uint256 indexed loanId,
        address indexed lender,
        uint256 amount
    );

    event LoanRepaid(
        uint256 indexed loanId,
        address indexed borrower,
        uint256 repaymentAmount
    );

    function createLoan(
        uint256 amount,
        uint256 interestRate,
        uint256 dueDate
    ) external {
        require(amount > 0, "Amount must be greater than 0");
        require(dueDate > block.timestamp, "Due date must be in the future");

        loans.push(
            Loan({
                id: loanCount,
                borrower: msg.sender,
                lender: address(0),
                amount: amount,
                interestRate: interestRate,
                dueDate: dueDate,
                status: LoanStatus.OPEN
            })
        );

        emit LoanCreated(loanCount, msg.sender, amount, interestRate, dueDate);
        loanCount++;
    }

    function fundLoan(uint256 loanId) external payable {
        require(loanId < loans.length, "Loan does not exist");

        Loan storage loan = loans[loanId];

        require(loan.status == LoanStatus.OPEN, "Loan is not open");
        require(msg.value == loan.amount, "Incorrect funding amount");
        require(msg.sender != loan.borrower, "Borrower cannot fund own loan");

        loan.lender = msg.sender;
        loan.status = LoanStatus.FUNDED;

        (bool sent, ) = payable(loan.borrower).call{value: msg.value}("");
        require(sent, "Transfer failed");

        emit LoanFunded(loanId, msg.sender, msg.value);
    }

    function repayLoan(uint256 loanId) external payable {
        require(loanId < loans.length, "Loan does not exist");

        Loan storage loan = loans[loanId];

        require(loan.status == LoanStatus.FUNDED, "Loan is not funded");
        require(msg.sender == loan.borrower, "Only borrower can repay");

        uint256 interest = (loan.amount * loan.interestRate) / 100;
        uint256 totalRepayment = loan.amount + interest;

        require(msg.value == totalRepayment, "Incorrect repayment amount");

        loan.status = LoanStatus.REPAID;

        (bool sent, ) = payable(loan.lender).call{value: msg.value}("");
        require(sent, "Transfer failed");

        emit LoanRepaid(loanId, msg.sender, msg.value);
    }

    function getLoans() external view returns (Loan[] memory) {
        return loans;
    }

    function getLoan(uint256 loanId) external view returns (Loan memory) {
        require(loanId < loans.length, "Loan does not exist");
        return loans[loanId];
    }

    function getRepaymentAmount(uint256 loanId) external view returns (uint256) {
        require(loanId < loans.length, "Loan does not exist");

        Loan memory loan = loans[loanId];
        uint256 interest = (loan.amount * loan.interestRate) / 100;

        return loan.amount + interest;
    }
}