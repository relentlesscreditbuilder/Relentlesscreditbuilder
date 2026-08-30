"use client";

import { useMemo, useState } from "react";

function currency(n: number) {
  return n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
}

function monthlyPayment(principal: number, aprPercent: number, months: number) {
  const r = aprPercent / 100 / 12;
  if (r === 0) return principal / months;
  return (principal * r) / (1 - Math.pow(1 + r, -months));
}

export default function CreditImpactCalculator() {
  const [mode, setMode] = useState<"auto" | "mortgage">("auto");
  const [price, setPrice] = useState(30000);
  const [down, setDown] = useState(3000);
  const [months, setMonths] = useState(72);
  const [highApr, setHighApr] = useState(18);
  const [lowApr, setLowApr] = useState(7);

  const config =
    mode === "auto"
      ? { price, down, months, priceMax: 90000, downMax: 20000 }
      : { price, down, months: months < 120 ? 360 : months, priceMax: 800000, downMax: 200000 };

  const financed = Math.max(config.price - config.down, 0);

  const results = useMemo(() => {
    const highPayment = monthlyPayment(financed, highApr, config.months);
    const lowPayment = monthlyPayment(financed, lowApr, config.months);
    const highTotal = highPayment * config.months;
    const lowTotal = lowPayment * config.months;
    return {
      highPayment,
      lowPayment,
      highTotal,
      lowTotal,
      highInterest: highTotal - financed,
      lowInterest: lowTotal - financed,
    };
  }, [financed, highApr, lowApr, config.months]);

  const diffTotal = results.highInterest - results.lowInterest;
  const diffMonthly = results.highPayment - results.lowPayment;

  return (
    <div className="rounded-3xl border border-black/5 bg-white p-6 shadow-sm shadow-black/5 md:p-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h3 className="text-xl font-bold text-navy">Adjust the Example</h3>
        <div className="flex rounded-full border border-black/10 p-1 text-sm font-semibold">
          <button
            className={`rounded-full px-4 py-1.5 ${mode === "auto" ? "bg-navy text-white" : "text-navy/60"}`}
            onClick={() => {
              setMode("auto");
              setPrice(30000);
              setDown(3000);
              setMonths(72);
            }}
          >
            Auto loan
          </button>
          <button
            className={`rounded-full px-4 py-1.5 ${mode === "mortgage" ? "bg-navy text-white" : "text-navy/60"}`}
            onClick={() => {
              setMode("mortgage");
              setPrice(350000);
              setDown(35000);
              setMonths(360);
            }}
          >
            Mortgage
          </button>
        </div>
      </div>

      <div className="mt-8 grid gap-8 md:grid-cols-2">
        <div className="space-y-6">
          <Field
            label={mode === "auto" ? "Vehicle Price ($)" : "Home Price ($)"}
            value={price}
            min={mode === "auto" ? 5000 : 100000}
            max={config.priceMax}
            step={1000}
            onChange={setPrice}
          />
          <Field
            label="Down Payment ($)"
            value={down}
            min={0}
            max={config.downMax}
            step={500}
            onChange={setDown}
          />
          {mode === "auto" && (
            <div>
              <label className="text-sm font-semibold text-navy">Loan Term (months)</label>
              <select
                className="mt-2 w-full rounded-xl border border-black/10 bg-white px-4 py-2.5 text-sm"
                value={months}
                onChange={(e) => setMonths(Number(e.target.value))}
              >
                {[24, 36, 48, 60, 72, 84].map((m) => (
                  <option key={m} value={m}>
                    {m} months ({Math.round((m / 12) * 10) / 10} yrs)
                  </option>
                ))}
              </select>
            </div>
          )}
          <Field
            label="Higher APR Example (%)"
            value={highApr}
            min={5}
            max={30}
            step={0.5}
            onChange={setHighApr}
            suffix="%"
          />
          <Field
            label="Lower APR Example (%)"
            value={lowApr}
            min={2}
            max={15}
            step={0.25}
            onChange={setLowApr}
            suffix="%"
          />
        </div>

        <div className="rounded-2xl bg-slate-50 p-6">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Amount Financed</p>
          <p className="text-2xl font-bold text-navy">{currency(financed)}</p>

          <div className="mt-6 grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-red-500">
                Higher APR Example ({highApr}%)
              </p>
              <p className="mt-1 text-sm text-slate-500">Monthly Payment</p>
              <p className="text-lg font-bold text-navy">{currency(results.highPayment)}</p>
              <p className="mt-1 text-sm text-slate-500">Total Interest</p>
              <p className="text-lg font-bold text-navy">{currency(results.highInterest)}</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-green">
                Lower APR Example ({lowApr}%)
              </p>
              <p className="mt-1 text-sm text-slate-500">Monthly Payment</p>
              <p className="text-lg font-bold text-navy">{currency(results.lowPayment)}</p>
              <p className="mt-1 text-sm text-slate-500">Total Interest</p>
              <p className="text-lg font-bold text-navy">{currency(results.lowInterest)}</p>
            </div>
          </div>

          <div className="mt-6 rounded-xl bg-green/10 p-4 text-center">
            <p className="text-2xl font-bold text-green">{currency(Math.max(diffTotal, 0))}</p>
            <p className="text-sm text-slate-600">more in total interest</p>
            <p className="mt-2 text-sm font-semibold text-navy">
              {currency(Math.max(diffMonthly, 0))}/mo more per month
            </p>
          </div>
        </div>
      </div>

      <p className="mt-6 text-xs text-slate-400">
        These numbers are examples only and are not loan offers. Actual rates, approvals, loan terms, and
        payments vary by lender, credit profile, income, debt, down payment, and other factors. APR examples
        are illustrative.
      </p>
    </div>
  );
}

function Field({
  label,
  value,
  min,
  max,
  step,
  onChange,
  suffix,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
  suffix?: string;
}) {
  return (
    <div>
      <div className="flex items-center justify-between">
        <label className="text-sm font-semibold text-navy">{label}</label>
        <span className="text-sm font-bold text-green">
          {suffix ? `${value}${suffix}` : value.toLocaleString()}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-2 w-full accent-green"
      />
    </div>
  );
}
