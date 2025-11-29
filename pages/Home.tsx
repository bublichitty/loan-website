import React from 'react';
import { ShieldCheck, Landmark, Users, BarChart3, Calculator } from 'lucide-react';
import PortalCard from '../components/PortalCard';
import { PortalType } from '../types';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  const portals = [
    {
      title: 'Admin Portal',
      description: 'Manage system configurations, user roles, and overall platform security.',
      icon: ShieldCheck,
      type: PortalType.ADMIN
    },
    {
      title: 'Lender Portal',
      description: 'Review loan applications, assess risks, and manage lending portfolios.',
      icon: Landmark,
      type: PortalType.LENDER
    },
    {
      title: 'Borrower Portal',
      description: 'Apply for loans, track status, and manage repayment schedules easily.',
      icon: Users,
      type: PortalType.BORROWER
    },
    {
      title: 'Analyst Portal',
      description: 'View real-time analytics, generate reports, and monitor market trends.',
      icon: BarChart3,
      type: PortalType.ANALYST
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero Section */}
      <div className="text-center mb-16 space-y-4">
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
          Welcome to <span className="text-blue-600">LoanFlow</span>
        </h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          The unified platform for secure, efficient, and transparent loan management. 
          Select your portal below to get started.
        </p>
        <div className="pt-4">
            <Link to="/eligibility" className="inline-flex items-center gap-2 px-6 py-3 bg-white border border-blue-200 text-blue-700 font-semibold rounded-full hover:bg-blue-50 transition-colors shadow-sm">
                <Calculator size={18} />
                Check Loan Eligibility
            </Link>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {portals.map((portal) => (
          <PortalCard
            key={portal.title}
            title={portal.title}
            description={portal.description}
            icon={portal.icon}
            type={portal.type}
          />
        ))}
      </div>
    </div>
  );
};

export default Home;