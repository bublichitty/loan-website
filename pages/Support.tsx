import React from 'react';
import { HelpCircle, FileText, MessageCircle } from 'lucide-react';

const Support: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      <h1 className="text-3xl font-bold text-slate-900 mb-4 text-center">Support Center</h1>
      <p className="text-center text-slate-500 mb-12 max-w-2xl mx-auto">Need help? Browse our documentation or contact our 24/7 support team.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow cursor-pointer">
            <HelpCircle className="w-10 h-10 text-blue-500 mb-4" />
            <h3 className="text-lg font-bold text-slate-900 mb-2">FAQs</h3>
            <p className="text-slate-500 text-sm">Find answers to commonly asked questions about loan applications and processing.</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow cursor-pointer">
            <FileText className="w-10 h-10 text-blue-500 mb-4" />
            <h3 className="text-lg font-bold text-slate-900 mb-2">Documentation</h3>
            <p className="text-slate-500 text-sm">Detailed guides for API integration, portal usage, and security protocols.</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow cursor-pointer">
            <MessageCircle className="w-10 h-10 text-blue-500 mb-4" />
            <h3 className="text-lg font-bold text-slate-900 mb-2">Live Chat</h3>
            <p className="text-slate-500 text-sm">Chat with a support agent in real-time for immediate assistance.</p>
        </div>
      </div>
    </div>
  );
};

export default Support;