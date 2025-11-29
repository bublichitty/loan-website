import { LucideIcon } from 'lucide-react';

export enum PortalType {
  ADMIN = 'Admin',
  LENDER = 'Lender',
  BORROWER = 'Borrower',
  ANALYST = 'Analyst'
}

export interface PortalCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  type: PortalType;
}

export interface NavItem {
  label: string;
  path: string;
}