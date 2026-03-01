import React from 'react';
import MunicipalDashboard from './MunicipalDashboard';
import ContractorDashboard from './ContractorDashboard';
import WardDashboard from './WardDashboard';
import SurveyorDashboard from './SurveyorDashboard';
import Infrastructure from './Infrastructure';

const Dashboard = ({ role, token }) => {
  const common = <Infrastructure token={token} />;
  switch (role) {
    case 'Municipal Authority':
      return (
        <>
          <MunicipalDashboard token={token} />
          {common}
        </>
      );
    case 'Contractor':
      return (
        <>
          <ContractorDashboard token={token} />
          {common}
        </>
      );
    case 'Ward Member':
      return (
        <>
          <WardDashboard token={token} />
          {common}
        </>
      );
    case 'Surveyor':
      return (
        <>
          <SurveyorDashboard token={token} />
          {common}
        </>
      );
    default:
      return <div>Unknown role</div>;
  }
};

export default Dashboard;