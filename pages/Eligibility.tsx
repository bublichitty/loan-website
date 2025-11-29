import React, { useState } from 'react';
import { Target, CheckCircle2, AlertCircle } from 'lucide-react';

const Eligibility: React.FC = () => {
  const [income, setIncome] = useState('');
  const [amount, setAmount] = useState('');
  const [result, setResult] = useState<'eligible' | 'ineligible' | null>(null);

  const checkEligibility = (e: React.FormEvent) => {
    e.preventDefault();
    const inc = parseFloat(income);
    const amt = parseFloat(amount);
    
    // Simple mock logic: Income must be at least 20% of loan amount monthly (aggressive, just for demo)
    // or typically loan <= 50x income? Let's say loan amount cannot exceed 36x monthly income (3 years salary roughly)
    // Actually simpler: Monthly payment shouldn't exceed 40% of income. 
    // Assuming 5 year term, 5% interest => ~ factor 0.018. 
    // Quick heuristic: Amount <= 30 * Monthly Income
    
    if (inc && amt) {
        if (amt <= inc * 30) {
            setResult('eligible');
        } else {
            setResult('ineligible');
        }
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col items-center">
      
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Loan Eligibility Checker</h1>
        <p className="text-slate-500">Find out instantly if you qualify for a loan with our quick assessment tool.</p>
      </div>

      <div className="w-full max-w-lg bg-white p-8 rounded-3xl shadow-xl border border-slate-100">
        <div className="flex items-center gap-3 mb-8 pb-6 border-b border-slate-100">
            <div className="p-3 bg-emerald-100 text-emerald-600 rounded-xl">
                <Target size={28} />
            </div>
            <div>
                <h2 className="text-xl font-bold text-slate-900">Check Your Status</h2>
                <p className="text-sm text-slate-500">Enter your financial details below</p>
            </div>
        </div>

        <form onSubmit={checkEligibility} className="space-y-6">
            <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                    Monthly Income (USD)
                </label>
                <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">$</span>
                    <input 
                        type="number" 
                        value={income}
                        onChange={(e) => setIncome(e.target.value)}
                        className="w-full pl-8 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                        placeholder="5000"
                        required
                    />
                </div>
            </div>

            <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                    Desired Loan Amount (USD)
                </label>
                <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">$</span>
                    <input 
                        type="number" 
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        className="w-full pl-8 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                        placeholder="150000"
                        required
                    />
                </div>
            </div>

            <button 
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 text-lg"
            >
                Check Eligibility
            </button>
        </form>

        {result && (
            <div className={`mt-8 p-4 rounded-xl border flex items-start gap-3 animate-fade-in ${result === 'eligible' ? 'bg-emerald-50 border-emerald-100 text-emerald-800' : 'bg-red-50 border-red-100 text-red-800'}`}>
                {result === 'eligible' ? <CheckCircle2 className="shrink-0 mt-0.5" /> : <AlertCircle className="shrink-0 mt-0.5" />}
                <div>
                    <h3 className="font-bold mb-1">{result === 'eligible' ? 'Congratulations! You are eligible.' : 'Not eligible for this amount.'}</h3>
                    <p className="text-sm opacity-90">
                        {result === 'eligible' 
                            ? "Based on your income, you qualify for this loan amount. Proceed to the Borrower Portal to apply."
                            : "The loan amount exceeds our safe lending ratio for your income. Try reducing the amount or increasing the term length."}
                    </p>
                </div>
            </div>
        )}
      </div>
    </div>
  );
};

export default Eligibility;