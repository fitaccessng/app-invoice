import React from 'react';
import { useParams } from 'react-router-dom';
import Analytics from './Analytics';
import ComplianceAnalytics from './ComplianceAnalytics';
import TaxAnalytics from './TaxAnalytics';
import UserAnalytics from './UserAnalytics';

const AnalyticsRouter = () => {
  const { view } = useParams();

  switch (view) {
    case 'dashboard':
      return <Analytics />;
    case 'compliance':
      return <ComplianceAnalytics />;
    case 'tax':
      return <TaxAnalytics />;
    case 'users':
      return <UserAnalytics />;
    default:
      return <Analytics />;
  }
};

export default AnalyticsRouter;