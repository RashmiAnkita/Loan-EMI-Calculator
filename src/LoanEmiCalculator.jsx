import React, { useMemo, useState } from "react";

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

function calculateEmi(principal, annualRate, tenureMonths) {
  if (principal <= 0 || tenureMonths <= 0) return 0;

  const monthlyRate = annualRate / 12 / 100;
  if (monthlyRate === 0) return principal / tenureMonths;

  const factor = Math.pow(1 + monthlyRate, tenureMonths);
  return (principal * monthlyRate * factor) / (factor - 1);
}

export default function LoanEmiCalculator() {
  const [amount, setAmount] = useState("500000");
  const [rate, setRate] = useState("8.5");
  const [years, setYears] = useState("5");
  const [errors, setErrors] = useState({});

  const result = useMemo(() => {
    const p = Number(amount);
    const r = Number(rate);
    const y = Number(years);
    if (!Number.isFinite(p) || !Number.isFinite(r) || !Number.isFinite(y) ||
        p <= 0 || r < 0 || y <= 0 || y > 40) return null;

    const months = Math.round(y * 12);
    const emi = calculateEmi(p, r, months);
    const totalPayment = emi * months;
    return { emi, totalInterest: totalPayment - p, totalPayment, months };
  }, [amount, rate, years]);

  function validateAndUpdate(field, value, setter) {
    setter(value);
    setErrors((current) => {
      const next = { ...current };
      const numeric = value.trim() === "" ? NaN : Number(value);

      if (!Number.isFinite(numeric)) {
        next[field] = "Enter a valid number.";
      } else if (field === "amount" && (numeric <= 0 || numeric > 1000000000)) {
        next[field] = "Amount must be greater than 0 and at most ₹100 crore.";
      } else if (field === "rate" && (numeric < 0 || numeric > 100)) {
        next[field] = "Rate must be between 0% and 100%.";
      } else if (field === "years" && (numeric <= 0 || numeric > 40)) {
        next[field] = "Tenure must be more than 0 and no more than 40 years.";
      } else {
        delete next[field];
      }
      return next;
    });
  }

  const hasErrors = Object.keys(errors).length > 0;
  const canCalculate = result && !hasErrors;

  return (
    <main className="page">
      <section className="calculator" aria-labelledby="page-title">
        <div className="intro">
          <span className="eyebrow">PLAN YOUR LOAN</span>
          <h1 id="page-title">Loan EMI Calculator</h1>
          <p>Estimate your monthly payment, interest and total repayment.</p>
        </div>

        <div className="content">
          <form className="form-panel" onSubmit={(event) => event.preventDefault()} noValidate>
            <div className="field">
              <label htmlFor="amount">Loan amount (₹)</label>
              <input
                id="amount" type="number" min="1" max="1000000000" step="1000"
                value={amount}
                onChange={(e) => validateAndUpdate("amount", e.target.value, setAmount)}
                aria-invalid={Boolean(errors.amount)}
                aria-describedby={errors.amount ? "amount-error" : undefined}
              />
              {errors.amount && <small className="error" id="amount-error">{errors.amount}</small>}
            </div>

            <div className="field">
              <label htmlFor="rate">Annual interest rate (%)</label>
              <input
                id="rate" type="number" min="0" max="100" step="0.1"
                value={rate}
                onChange={(e) => validateAndUpdate("rate", e.target.value, setRate)}
                aria-invalid={Boolean(errors.rate)}
                aria-describedby={errors.rate ? "rate-error" : undefined}
              />
              {errors.rate && <small className="error" id="rate-error">{errors.rate}</small>}
            </div>

            <div className="field">
              <label htmlFor="years">Loan tenure (years)</label>
              <input
                id="years" type="number" min="0.1" max="40" step="0.5"
                value={years}
                onChange={(e) => validateAndUpdate("years", e.target.value, setYears)}
                aria-invalid={Boolean(errors.years)}
                aria-describedby={errors.years ? "years-error" : undefined}
              />
              {errors.years && <small className="error" id="years-error">{errors.years}</small>}
            </div>
            <p className="hint">Use a tenure from 0.1 to 40 years. Results are estimates.</p>
          </form>

          <section className="result-panel" aria-live="polite" aria-label="EMI results">
            <span className="result-label">YOUR MONTHLY EMI</span>
            <div className="emi-value">
              {canCalculate ? currency.format(result.emi) : "—"}
            </div>
            <div className="result-divider" />
            <div className="result-row">
              <span>Total interest</span>
              <strong>{canCalculate ? currency.format(result.totalInterest) : "—"}</strong>
            </div>
            <div className="result-row">
              <span>Total payment</span>
              <strong>{canCalculate ? currency.format(result.totalPayment) : "—"}</strong>
            </div>
            <div className="result-row">
              <span>Number of payments</span>
              <strong>{canCalculate ? result.months : "—"}</strong>
            </div>
            {!canCalculate && (
              <p className="result-note">Enter valid loan details to see your estimate.</p>
            )}
            <p className="disclaimer">
              Estimate only. Actual EMI may vary based on lender fees, rate changes
              and repayment terms.
            </p>
          </section>
        </div>
        <footer>Calculated using the standard reducing-balance EMI formula.</footer>
      </section>
    </main>
  );
}