import React from 'react';
import { DepositRequest } from '../types';
import { Button } from './Button';

interface AdminDashboardProps {
    depositRequests: DepositRequest[];
    onApproveDeposit: (id: string) => void;
    onRejectDeposit: (id: string) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ depositRequests, onApproveDeposit, onRejectDeposit }) => {
  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-bold text-white">Admin Panel</h2>
      <div className="glass-panel rounded-xl overflow-hidden">
        <table className="w-full text-sm text-left text-gray-400">
            <thead className="bg-white/5 text-white uppercase"><tr><th className="p-4">User</th><th className="p-4">Amount</th><th className="p-4">Ref</th><th className="p-4">Action</th></tr></thead>
            <tbody>
                {depositRequests.map(req => (
                    <tr key={req.id} className="border-b border-white/5">
                        <td className="p-4">{req.userName}<div className="text-xs">{req.role}</div></td>
                        <td className="p-4">{req.amount}</td>
                        <td className="p-4 text-joburg-gold">{req.reference}</td>
                        <td className="p-4">
                            {req.status === 'pending' ? (
                                <div className="flex gap-2">
                                    <Button size="sm" onClick={() => onApproveDeposit(req.id)} className="bg-green-600">Approve</Button>
                                    <Button size="sm" onClick={() => onRejectDeposit(req.id)} variant="ghost">Reject</Button>
                                </div>
                            ) : <span className="uppercase">{req.status}</span>}
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
      </div>
    </div>
  );
};