<<<<<<< HEAD
# Loan EMI Calculator

A responsive React + Vite loan EMI calculator. Users can enter a loan amount, annual interest rate and tenure to see the estimated monthly EMI, total interest and total repayment.

## Features

- Live EMI calculation using the standard reducing-balance formula
- Validation for loan amount, interest rate and tenure
- Supports a 0% interest rate
- Indian Rupee formatting
- Responsive layout and accessible input labels/error messages

## Run locally

Requires Node.js 18 or later.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

## EMI formula

For principal `P`, monthly interest rate `r` (annual rate divided by 12 and 100), and number of monthly payments `n`:

`EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)`

At 0% interest, EMI is `P / n`.

## Notes

This is an educational estimate, not a loan offer. Actual lender calculations may include fees, rate changes, insurance or other terms.
=======
# Loan-EMI-Calculator
Building a small loan EMI calculator as a web component with React and inputs for amount, interest rate and tenure, input validation, and a monthly EMI plus total interest output.
>>>>>>> 9000ae0bb1af58e442f398a69a78c06ee46da8b1
