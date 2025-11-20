import React, { useState } from 'react';
import { UserRole, Bundle, Task, UserProfile, WorkerProfile, DepositRequest } from './types';
import { MOCK_BUNDLES, MOCK_TASKS, MOCK_WORKER_PROFILE } from './constants';
import { WorkerDashboard } from './components/WorkerDashboard';
import { CreatorDashboard } from './components/CreatorDashboard';
import { AdminDashboard } from './components/AdminDashboard';
import { LandingPage } from './components/LandingPage';
import { AuthWizard } from './components/AuthWizard';

const App: React.FC = () => {
  const [view, setView] = useState<'landing' | 'auth' | 'app'>('landing');
  const [user, setUser] = useState<UserProfile | null>(null);
  const [bundles, setBundles] = useState<Bundle[]>(MOCK_BUNDLES);
  const [tasks, setTasks] = useState<Task[]>(MOCK_TASKS);
  const [workerProfile, setWorkerProfile] = useState<WorkerProfile>(MOCK_WORKER_PROFILE);
  const [creatorBalance, setCreatorBalance] = useState<number>(0.00);
  const [depositRequests, setDepositRequests] = useState<DepositRequest[]>([]);

  const handleAuthComplete = (profile: UserProfile) => { setUser(profile); setView('app'); };
  const handleRequestDeposit = (amount: number, type: any, reference: string) => {
      const req: DepositRequest = { id: `d_${Date.now()}`, userId: user!.id, userName: user!.name || 'User', role: user!.role, amount, method: 'cardless_cash_send', reference, status: 'pending', date: '2025', type };
      setDepositRequests(p => [req, ...p]);
      if (user!.role === 'worker' && type === 'security_deposit') setWorkerProfile(p => ({...p, depositStatus: 'pending'}));
  };
  const handleApprove = (id: string) => {
      const req = depositRequests.find(r => r.id === id);
      if (!req) return;
      setDepositRequests(p => p.map(r => r.id === id ? {...r, status: 'approved'} : r));
      if (req.role === 'worker') setWorkerProfile(p => ({...p, depositStatus: 'paid', daysActive: 1}));
      if (req.role === 'creator') setCreatorBalance(p => p + req.amount);
  };
  const handleReject = (id: string) => setDepositRequests(p => p.map(r => r.id === id ? {...r, status: 'rejected'} : r));

  if (view === 'landing') return <LandingPage onGetStarted={() => setView('auth')} onLogin={() => setView('auth')} />;
  if (view === 'auth') return <AuthWizard onComplete={handleAuthComplete} defaultMode="login" />;

  return (
      <div className="min-h-screen bg-charcoal text-white">
          <div className="max-w-6xl mx-auto p-6">
              {user?.role === 'worker' && <WorkerDashboard tasks={tasks} onTaskComplete={() => {}} profile={workerProfile} onRequestDeposit={handleRequestDeposit} />}
              {user?.role === 'creator' && <CreatorDashboard bundles={bundles} onCreateBundle={b => setBundles(p => [b, ...p])} balance={creatorBalance} onRequestDeposit={handleRequestDeposit} />}
              {user?.role === 'admin' && <AdminDashboard depositRequests={depositRequests} onApproveDeposit={handleApprove} onRejectDeposit={handleReject} />}
          </div>
      </div>
  );
};
export default App;