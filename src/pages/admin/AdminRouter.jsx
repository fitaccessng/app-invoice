import React from 'react';
import { useParams } from 'react-router-dom';
import UserManagement from './UserManagement';
import RoleManagement from './RoleManagement';
import SystemSettings from './SystemSettings';
import BoardDecisions from './BoardDecisions';
import AuditReports from './AuditReports';

const AdminRouter = () => {
  const { view } = useParams();

  const renderView = () => {
    switch (view) {
      case 'users':
        return <UserManagement />;
      case 'roles':
        return <RoleManagement />;
      case 'settings':
        return <SystemSettings />;
      case 'board-decisions':
        return <BoardDecisions />;
      case 'audit-reports':
        return <AuditReports />;
      default:
        return <UserManagement />;
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900">
      {renderView()}
    </div>
  );
};

export default AdminRouter;