import React from 'react';

const About: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16 text-center">
      <h1 className="text-3xl font-bold text-slate-900 mb-4">About LoanFlow</h1>
      <p className="text-slate-600 leading-relaxed text-lg">
        LoanFlow is a next-generation financial technology platform designed to streamline the lending lifecycle. 
        We connect borrowers, lenders, and analysts in a unified, secure ecosystem powered by advanced data analytics.
      </p>
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
            <div className="text-4xl font-bold text-blue-600 mb-2">10k+</div>
            <div className="text-slate-500">Active Users</div>
        </div>
        <div className="p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
            <div className="text-4xl font-bold text-blue-600 mb-2">$500M</div>
            <div className="text-slate-500">Processed Loans</div>
        </div>
        <div className="p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
            <div className="text-4xl font-bold text-blue-600 mb-2">99.9%</div>
            <div className="text-slate-500">Uptime</div>
        </div>
      </div>
    </div>
  );
};

export default About;