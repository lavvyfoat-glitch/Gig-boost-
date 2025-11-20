import React, { useState } from 'react';
import { Button } from './Button';
import { UserProfile } from '../types';

export const AuthWizard: React.FC<{onComplete: (u: UserProfile) => void, defaultMode: 'login'|'signup'}> = ({ onComplete, defaultMode }) => {
    const [phone, setPhone] = useState('');
    const [pass, setPass] = useState('');
    const handleSub = (e: React.FormEvent) => {
        e.preventDefault();
        if (phone === 'admin' && pass === 'admin') {
            onComplete({ id: 'admin', role: 'admin', phoneNumber: 'admin', name: 'Admin', isVerified: true });
        } else {
            onComplete({ id: 'u1', role: 'worker', phoneNumber: phone, name: 'User', isVerified: true });
        }
    };
    return (
        <div className="min-h-screen flex items-center justify-center bg-charcoal">
            <form onSubmit={handleSub} className="glass-panel p-8 rounded-xl w-full max-w-md space-y-4">
                <h2 className="text-2xl text-white font-bold text-center">{defaultMode.toUpperCase()}</h2>
                <input className="w-full p-3 bg-black/50 rounded text-white border border-white/10" placeholder="Phone" value={phone} onChange={e => setPhone(e.target.value)} />
                <input className="w-full p-3 bg-black/50 rounded text-white border border-white/10" type="password" placeholder="Password" value={pass} onChange={e => setPass(e.target.value)} />
                <Button className="w-full">Continue</Button>
            </form>
        </div>
    );
};