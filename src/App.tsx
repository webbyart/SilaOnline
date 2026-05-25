import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import { Login, Register } from './components/Auth';
import { RegisterProfile, PendingApproval } from './components/RegisterProfile';
import Dashboard from './components/Dashboard';
import ProjectList from './components/ProjectList';
import AdminPanel from './components/AdminPanel';
import Approvals from './components/Approvals';
import ExecutionPlans from './components/ExecutionPlans';
import ChaiyaphumTemplate from './components/ChaiyaphumTemplate';
import Tracking from './components/Tracking';
import LocalGovInfo from './components/LocalGovInfo';
import StrategicAlignment from './components/StrategicAlignment';
import AssetRegister from './components/AssetRegister';
import ELaasBudget from './components/ELaasBudget';
import SsoAuthManager from './components/SsoAuthManager';
import ExecutiveReport from './components/ExecutiveReport';
import BudgetAdjustments from './components/BudgetAdjustments';
import { Pha01Report, Pha02Report, Phad01Report, Phad02Report } from './components/OfficialReports';
import GoogleSheetScript from './components/GoogleSheetScript';
import UserManual from './components/UserManual';

import { ErrorBoundary } from './components/ErrorBoundary';

export default function App() {
  return (
    <BrowserRouter>
      <ErrorBoundary>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/register-profile" element={<RegisterProfile />} />
          <Route path="/pending" element={<PendingApproval />} />
          
          <Route path="/" element={<Layout><Dashboard /></Layout>} />
          <Route path="/local-gov" element={<Layout><LocalGovInfo /></Layout>} />
          <Route path="/strategic-alignment" element={<Layout><StrategicAlignment /></Layout>} />
          <Route path="/projects" element={<Layout><ProjectList /></Layout>} />
          <Route path="/execution-plans" element={<Layout><ExecutionPlans /></Layout>} />
          <Route path="/asset-register" element={<Layout><AssetRegister /></Layout>} />
          <Route path="/approvals" element={<Layout><Approvals /></Layout>} />
          <Route path="/tracking" element={<Layout><Tracking /></Layout>} />
          <Route path="/e-laas" element={<Layout><ELaasBudget /></Layout>} />
          <Route path="/dla-sso" element={<Layout><SsoAuthManager /></Layout>} />
          <Route path="/chaiyaphum-template" element={<Layout><ChaiyaphumTemplate /></Layout>} />
          <Route path="/admin" element={<Layout><AdminPanel /></Layout>} />
          
          {/* New Custom Applet Routes */}
          <Route path="/executive-report" element={<Layout><ExecutiveReport /></Layout>} />
          <Route path="/budget-adjustments" element={<Layout><BudgetAdjustments /></Layout>} />
          <Route path="/report-pha01" element={<Layout><Pha01Report /></Layout>} />
          <Route path="/report-pha02" element={<Layout><Pha02Report /></Layout>} />
          <Route path="/report-phad01" element={<Layout><Phad01Report /></Layout>} />
          <Route path="/report-phad02" element={<Layout><Phad02Report /></Layout>} />
          <Route path="/google-sheets-script" element={<Layout><GoogleSheetScript /></Layout>} />
          <Route path="/user-manual" element={<Layout><UserManual /></Layout>} />
          
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </ErrorBoundary>
    </BrowserRouter>
  );
}
