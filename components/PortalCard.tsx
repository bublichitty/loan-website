import React from 'react';
import { useNavigate } from 'react-router-dom';
import { LucideIcon, ArrowRight } from 'lucide-react';
import { PortalType } from '../types';

interface PortalCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  type: PortalType;
}

const PortalCard: React.FC<PortalCardProps> = ({ title, description, icon: Icon, type }) => {
  const navigate = useNavigate();

  const handleCardClick = () => {
    navigate('/login', { state: { portal: type } });
  };

  return (
    <div 
      onClick={handleCardClick}
      className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md hover:border-blue-100 hover:-translate-y-1 transition-all duration-300 cursor-pointer group"
    >
      <div className="h-12 w-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors">
        <Icon size={24} />
      </div>
      <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
        {title}
      </h3>
      <p className="text-slate-500 text-sm leading-relaxed mb-4">
        {description}
      </p>
      <div className="flex items-center text-blue-600 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity transform translate-x-[-10px] group-hover:translate-x-0 duration-300">
        Access Portal <ArrowRight size={16} className="ml-1" />
      </div>
    </div>
  );
};

export default PortalCard;