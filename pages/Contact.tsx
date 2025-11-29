import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      <h1 className="text-3xl font-bold text-slate-900 mb-10 text-center">Get in Touch</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="space-y-8">
            <h3 className="text-xl font-bold text-slate-800">Contact Information</h3>
            <div className="flex items-start gap-4">
                <div className="bg-blue-100 p-3 rounded-lg text-blue-600">
                    <Mail size={20} />
                </div>
                <div>
                    <p className="font-semibold text-slate-900">Email</p>
                    <p className="text-slate-500">support@loanflow.com</p>
                </div>
            </div>
            <div className="flex items-start gap-4">
                <div className="bg-blue-100 p-3 rounded-lg text-blue-600">
                    <Phone size={20} />
                </div>
                <div>
                    <p className="font-semibold text-slate-900">Phone</p>
                    <p className="text-slate-500">+1 (555) 123-4567</p>
                </div>
            </div>
            <div className="flex items-start gap-4">
                <div className="bg-blue-100 p-3 rounded-lg text-blue-600">
                    <MapPin size={20} />
                </div>
                <div>
                    <p className="font-semibold text-slate-900">Office</p>
                    <p className="text-slate-500">123 Fintech Blvd, Suite 100<br/>San Francisco, CA 94107</p>
                </div>
            </div>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100">
            <form className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Name</label>
                    <input type="text" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Your Name" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Message</label>
                    <textarea rows={4} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" placeholder="How can we help?"></textarea>
                </div>
                <button className="w-full bg-slate-900 text-white font-bold py-3 rounded-xl hover:bg-slate-800 transition-colors">Send Message</button>
            </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;