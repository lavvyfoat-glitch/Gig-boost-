import React, { useState } from 'react';
import { Bundle, Platform, TaskType, DepositRequest } from '../types';
import { Button } from './Button';
import { PlusCircle, Wallet, Landmark, CheckCircle2 } from './Icons';
import { MOCK_CREATOR_REFERRALS } from '../constants';

interface CreatorDashboardProps {
    bundles: Bundle[];
    onCreateBundle: (bundle: Bundle) => void;
    balance: number;
    onRequestDeposit: (amount: number, type: DepositRequest['type'], reference: string) => void;
}

export const CreatorDashboard: React.FC<CreatorDashboardProps> = ({ bundles, onCreateBundle, balance, onRequestDeposit }) => {
  const [showDeposit, setShowDeposit] = useState(false);
  const [depositAmount, setDepositAmount] = useState(11);
  const [depositRef, setDepositRef] = useState('');
  const [step, setStep] = useState(1);
  const [platform, setPlatform] = useState<Platform | null>(null);
  const [url, setUrl] = useState('');

  const handleDeposit = () => {
      onRequestDeposit(depositAmount, 'wallet_topup', depositRef);
      setShowDeposit(false);
  };

  const createCampaign = () => {
      if (!platform) return;
      const b: Bundle = {
          id: `b_${Date.now()}`, name: `${platform} Campaign`, platform, targetUrl: url,
          totalEngagement: 1000, completedEngagement: 0, cost: 2.5, status: 'active', interactionType: TaskType.LIKE
      };
      onCreateBundle(b);
      setStep(1);
  };

  return (
    <div className="space-y-8">
        <div className="flex justify-between items-center">
            <div><h2 className="text-2xl font-bold text-white">Creator Dashboard</h2></div>
            <div className="flex gap-2">
                <Button onClick={() => setShowDeposit(true)} variant="secondary"><PlusCircle className="w-4 h-4 mr-2"/> Add Funds</Button>
                <Button onClick={() => setStep(2)}>New Campaign</Button>
            </div>
        </div>

        <div className="glass-panel p-6 rounded-xl">
            <p className="text-gray-400">Balance</p>
            <h2 className="text-3xl font-bold text-white">${balance.toFixed(2)}</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
            {bundles.map(b => (
                <div key={b.id} className="glass-panel p-4 rounded-xl">
                    <h4 className="text-white font-bold">{b.name}</h4>
                    <div className="w-full bg-gray-700 h-1 rounded mt-2"><div className="bg-joburg-orange h-1 rounded" style={{width: `${(b.completedEngagement/b.totalEngagement)*100}%`}}></div></div>
                    <p className="text-xs text-gray-400 mt-1">{b.completedEngagement} / {b.totalEngagement}</p>
                </div>
            ))}
        </div>

        {showDeposit && (
            <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
                <div className="bg-charcoal-light p-6 rounded-xl max-w-md w-full">
                    <h3 className="text-white font-bold mb-4">Deposit Funds (Min $11)</h3>
                    <div className="bg-white/5 p-4 rounded mb-4">
                        <p className="text-gray-300 text-sm">Send to: <span className="text-white font-bold">katlegodibake@gmail.com</span> (Capitec)</p>
                    </div>
                    <input type="number" className="w-full p-3 bg-black/50 rounded border border-white/10 text-white mb-4" value={depositAmount} onChange={e => setDepositAmount(Number(e.target.value))} min={11} />
                    <input type="text" placeholder="Reference" className="w-full p-3 bg-black/50 rounded border border-white/10 text-white mb-4" value={depositRef} onChange={e => setDepositRef(e.target.value)} />
                    <Button onClick={handleDeposit} className="w-full">Submit</Button>
                    <Button onClick={() => setShowDeposit(false)} variant="ghost" className="w-full mt-2">Cancel</Button>
                </div>
            </div>
        )}

        {step === 2 && (
            <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
                <div className="bg-charcoal-light p-6 rounded-xl max-w-md w-full">
                    <h3 className="text-white font-bold mb-4">New Campaign</h3>
                    <select className="w-full p-3 bg-black/50 rounded text-white mb-4" onChange={e => setPlatform(e.target.value as Platform)}>
                        <option>Select Platform</option>
                        {Object.values(Platform).map(p => <option key={p} value={p}>{p}</option>)}
                    </select>
                    <input type="text" placeholder="Target URL" className="w-full p-3 bg-black/50 rounded text-white mb-4" value={url} onChange={e => setUrl(e.target.value)} />
                    <Button onClick={createCampaign} className="w-full">Launch</Button>
                    <Button onClick={() => setStep(1)} variant="ghost" className="w-full mt-2">Cancel</Button>
                </div>
            </div>
        )}
    </div>
  );
};