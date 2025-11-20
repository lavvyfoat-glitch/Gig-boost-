import React from 'react';
import { Button } from './Button';

export const LandingPage: React.FC<{onGetStarted: () => void, onLogin: () => void}> = ({ onGetStarted, onLogin }) => (
    <div className="min-h-screen bg-charcoal text-white flex flex-col items-center justify-center text-center p-4">
        <h1 className="text-5xl font-bold mb-6">GigBoost<span className="text-joburg-orange">.sa</span></h1>
        <p className="text-xl text-gray-400 mb-8 max-w-2xl">The #1 marketplace for social engagement in South Africa.</p>
        <div className="flex gap-4">
            <Button size="lg" onClick={onGetStarted}>Get Started</Button>
            <Button size="lg" variant="secondary" onClick={onLogin}>Log In</Button>
        </div>
    </div>
);