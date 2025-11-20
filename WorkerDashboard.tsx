import React, { useState } from 'react';
import { Task, TaskType, Platform, WorkerProfile, DepositRequest } from '../types';
import { MOCK_WORKER_REFERRALS } from '../constants';
import { Button } from './Button';
import { Instagram, Video, Youtube, CheckCircle2, UploadCloud, Loader2, Gift, Copy, ShieldCheck, Lock, CreditCard, Landmark, Ticket, Smartphone } from './Icons';
import { verifyScreenshot } from '../services/geminiService';

interface WorkerDashboardProps {
    tasks: Task[];
    onTaskComplete: (taskId: string, bundleId?: string) => void;
    profile: WorkerProfile;
    onRequestDeposit: (amount: number, type: DepositRequest['type'], reference: string) => void;
}

export const WorkerDashboard: React.FC<WorkerDashboardProps> = ({ tasks, onTaskComplete, profile, onRequestDeposit }) => {
  const [activeTask, setActiveTask] = useState<Task | null>(null);
  const [verifying, setVerifying] = useState(false);
  const [walletBalance, setWalletBalance] = useState(125);
  const [depositStep, setDepositStep] = useState<'info' | 'manual_entry'>('info');
  const [depositReference, setDepositReference] = useState('');
  const [showWithdraw, setShowWithdraw] = useState(false);
  const [withdrawAmount, setWithdrawAmount] = useState<number>(0);
  const [withdrawDetails, setWithdrawDetails] = useState('');
  const [processingPayment, setProcessingPayment] = useState(false);

  const handleStartTask = (task: Task) => {
    if (task.type === TaskType.FOLLOW && !profile.isPremium) return;
    setActiveTask(task);
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files?.[0] || !activeTask) return;
    setVerifying(true);
    const reader = new FileReader();
    reader.onloadend = async () => {
      const result = await verifyScreenshot(reader.result as string, activeTask.description, activeTask.platform);
      if (result.verified) {
        setWalletBalance(p => p + activeTask.reward);
        onTaskComplete(activeTask.id, activeTask.bundleId);
        setActiveTask(null);
      }
      setVerifying(false);
    };
    reader.readAsDataURL(e.target.files[0]);
  };

  const submitDeposit = () => {
      setProcessingPayment(true);
      setTimeout(() => {
          onRequestDeposit(100, 'security_deposit', depositReference);
          setProcessingPayment(false);
          setDepositStep('info');
      }, 1500);
  };

  if (profile.depositStatus === 'unpaid' || profile.depositStatus === 'pending') {
      return (
          <div className="p-8 text-center max-w-xl mx-auto bg-charcoal-light rounded-xl border border-white/10">
              <Lock className="w-12 h-12 text-joburg-orange mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-white">Account Activation</h2>
              <p className="text-gray-400 mb-6">R100 Refundable Security Deposit required.</p>
              {depositStep === 'info' ? (
                  <Button onClick={() => setDepositStep('manual_entry')} className="w-full">Deposit R100</Button>
              ) : (
                  <div className="text-left space-y-4">
                      <div className="bg-white/5 p-4 rounded-lg">
                          <p className="text-sm text-gray-300">Email: <span className="text-white font-bold">katlegodibake@gmail.com</span></p>
                          <p className="text-sm text-gray-300">Method: Capitec Cash Send</p>
                      </div>
                      <input className="w-full p-3 bg-black/50 rounded border border-white/10 text-white" placeholder="Reference Code" value={depositReference} onChange={e => setDepositReference(e.target.value)} />
                      <Button onClick={submitDeposit} disabled={!depositReference} isLoading={processingPayment} className="w-full">Submit Proof</Button>
                  </div>
              )}
          </div>
      );
  }

  return (
    <div className="space-y-6">
        <div className="glass-panel p-6 rounded-xl">
            <p className="text-gray-400">Wallet Balance</p>
            <h2 className="text-3xl font-bold text-white">R{walletBalance}.00</h2>
            <Button onClick={() => setShowWithdraw(true)} disabled={walletBalance < 200} size="sm" className="mt-2">Withdraw (Min R200)</Button>
        </div>
        <div className="grid gap-4">
            {tasks.map(task => (
                <div key={task.id} onClick={() => handleStartTask(task)} className="glass-panel p-4 rounded-xl flex justify-between cursor-pointer hover:bg-white/5">
                    <div className="flex items-center gap-3">
                        {task.platform === Platform.INSTAGRAM ? <Instagram /> : <Video />}
                        <div>
                            <h4 className="text-white font-medium">{task.description}</h4>
                            <span className="text-xs text-gray-400">R{task.reward} • {task.timeEstimate}</span>
                        </div>
                    </div>
                    {task.type === TaskType.FOLLOW && !profile.isPremium && <Lock className="w-4 h-4 text-gray-500" />}
                </div>
            ))}
        </div>
        
        {activeTask && (
            <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
                <div className="bg-charcoal-light p-6 rounded-xl max-w-md w-full border border-white/10">
                    <h3 className="text-xl font-bold text-white mb-4">{activeTask.type}</h3>
                    <p className="text-white mb-6">{activeTask.description}</p>
                    <div className="space-y-4">
                        <a href={activeTask.targetUrl} target="_blank" className="block w-full py-3 bg-white/10 text-center rounded text-white">Open App</a>
                        <label className="block w-full py-8 border-2 border-dashed border-white/20 rounded text-center cursor-pointer hover:border-joburg-orange text-gray-400">
                            {verifying ? <Loader2 className="animate-spin mx-auto" /> : <><UploadCloud className="mx-auto mb-2" /> Upload Screenshot</>}
                            <input type="file" hidden onChange={handleFileChange} disabled={verifying} />
                        </label>
                    </div>
                    <Button variant="ghost" onClick={() => setActiveTask(null)} className="mt-4 w-full">Cancel</Button>
                </div>
            </div>
        )}

        {showWithdraw && (
            <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
                <div className="bg-charcoal-light p-6 rounded-xl max-w-md w-full">
                    <h3 className="text-white font-bold mb-4">Withdraw Funds</h3>
                    <input type="number" placeholder="Amount (Min R200)" className="w-full p-3 bg-black/50 rounded border border-white/10 text-white mb-4" value={withdrawAmount} onChange={e => setWithdrawAmount(Number(e.target.value))} />
                    <input type="text" placeholder="Bank Details / Phone" className="w-full p-3 bg-black/50 rounded border border-white/10 text-white mb-4" value={withdrawDetails} onChange={e => setWithdrawDetails(e.target.value)} />
                    <div className="flex gap-2">
                        <Button onClick={() => setShowWithdraw(false)} variant="secondary" className="flex-1">Cancel</Button>
                        <Button disabled={withdrawAmount < 200 || !withdrawDetails} className="flex-1">Submit</Button>
                    </div>
                </div>
            </div>
        )}
    </div>
  );
};