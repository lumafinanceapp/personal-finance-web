import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Building2, Wallet, Target, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';

const Onboarding = () => {
    const [step, setStep] = useState(1);
    const [incomeType, setIncomeType] = useState('');
    const [goals, setGoals] = useState([]);
    const [isConnecting, setIsConnecting] = useState(false);
    const navigate = useNavigate();

    const handleNext = () => setStep(prev => prev + 1);

    const toggleGoal = (id) => {
        setGoals(prev => prev.includes(id) ? prev.filter(g => g !== id) : [...prev, id]);
    };

    const handleConnectBank = () => {
        setIsConnecting(true);
        // Mock open banking connection delay
        setTimeout(() => {
            setIsConnecting(false);
            handleNext();
        }, 2500);
    };

    const handleFinish = () => {
        // Navigate to dashboard
        navigate('/');
    };

    return (
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
            {/* Background Glow */}
            <div style={{ position: 'absolute', top: '20%', left: '20%', width: '30vw', height: '30vw', background: 'radial-gradient(circle, rgba(79, 70, 229, 0.15) 0%, transparent 60%)', filter: 'blur(60px)', zIndex: 0 }} />

            <div className="glass-panel animate-slide-up" style={{ width: '100%', maxWidth: '560px', padding: '3rem', zIndex: 1 }}>

                {/* Progress steps */}
                <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '3rem' }}>
                    {[1, 2, 3].map(s => (
                        <div key={s} style={{
                            flex: 1, height: '4px', borderRadius: '2px',
                            background: s <= step ? 'var(--primary)' : 'rgba(255,255,255,0.1)'
                        }} />
                    ))}
                </div>

                {step === 1 && (
                    <div className="animate-slide-up">
                        <div style={{ marginBottom: '2rem' }}>
                            <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>How do you earn?</h1>
                            <p style={{ color: 'var(--text-secondary)' }}>This helps Luma personalize your cashflow analysis and shock day predictions.</p>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <SelectionCard
                                icon={<Building2 size={24} />}
                                title="Fixed Salary"
                                desc="I receive a regular paycheck on a set schedule."
                                selected={incomeType === 'salary'}
                                onClick={() => setIncomeType('salary')}
                            />
                            <SelectionCard
                                icon={<Wallet size={24} />}
                                title="Freelance / Business"
                                desc="My income is variable and comes at different times."
                                selected={incomeType === 'variable'}
                                onClick={() => setIncomeType('variable')}
                            />
                        </div>

                        <button
                            className="btn-primary"
                            style={{ width: '100%', marginTop: '2rem', padding: '1rem' }}
                            onClick={handleNext}
                            disabled={!incomeType}
                        >
                            Continue
                        </button>
                    </div>
                )}

                {step === 2 && (
                    <div className="animate-slide-up">
                        <div style={{ marginBottom: '2rem' }}>
                            <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Connect your bank</h1>
                            <p style={{ color: 'var(--text-secondary)' }}>Securely link your Nigerian bank account to let Luma analyze your spending patterns automatically.</p>
                        </div>

                        <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px dashed var(--border-subtle)', borderRadius: '16px', padding: '3rem 2rem', textAlign: 'center' }}>
                            {isConnecting ? (
                                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
                                    <div style={{ width: '48px', height: '48px', borderRadius: '24px', border: '3px solid var(--primary)', borderTopColor: 'transparent', animation: 'spin 1s linear infinite' }} />
                                    <p style={{ color: 'var(--text-secondary)' }}>Authenticating with your bank...</p>
                                </div>
                            ) : (
                                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
                                    <div style={{ padding: '1rem', background: 'var(--primary-glow)', borderRadius: '20px', color: 'var(--primary)' }}>
                                        <Sparkles size={32} />
                                    </div>
                                    <h3 style={{ fontSize: '1.25rem' }}>Secure Open Banking</h3>
                                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>We use bank-grade security. We can only read your data, never move your money.</p>
                                    <button className="btn-primary" style={{ marginTop: '1rem' }} onClick={handleConnectBank}>
                                        Link Account via Mono / Okra
                                    </button>
                                </div>
                            )}
                        </div>

                        {!isConnecting && (
                            <button style={{ background: 'none', border: 'none', color: 'var(--text-muted)', width: '100%', marginTop: '1rem', cursor: 'pointer', fontFamily: 'Inter' }} onClick={handleNext}>
                                Skip for now (Manual entry)
                            </button>
                        )}
                    </div>
                )}

                {step === 3 && (
                    <div className="animate-slide-up">
                        <div style={{ marginBottom: '2rem' }}>
                            <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>What are your goals?</h1>
                            <p style={{ color: 'var(--text-secondary)' }}>Select all that apply. Luma will tailor insights to help you hit these targets.</p>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxHeight: '50vh', overflowY: 'auto', paddingRight: '0.5rem' }}>
                            {[
                                { id: 'debt', title: 'Get out of debt', desc: 'Pay down loans and clear overdrafts' },
                                { id: 'emergency', title: 'Build emergency fund', desc: 'Save 3-6 months of essential expenses' },
                                { id: 'invest', title: 'Grow my investments', desc: 'Maximize returns and build wealth' },
                                { id: 'purchase', title: 'Save for a major purchase', desc: 'Home, car, wedding, or vacation' },
                                { id: 'track', title: 'Track my spending', desc: 'Understand exactly where my money goes' },
                                { id: 'retire', title: 'Plan for retirement', desc: 'Ensure long-term financial security' }
                            ].map(g => (
                                <SelectionCard
                                    key={g.id}
                                    icon={<Target size={24} />}
                                    title={g.title}
                                    desc={g.desc}
                                    selected={goals.includes(g.id)}
                                    onClick={() => toggleGoal(g.id)}
                                />
                            ))}
                        </div>

                        <button
                            className="btn-primary"
                            style={{ width: '100%', marginTop: '2rem', padding: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
                            onClick={handleFinish}
                            disabled={goals.length === 0}
                        >
                            Complete Setup <ArrowRight size={18} />
                        </button>
                    </div>
                )}

            </div>
            <style dangerouslySetInnerHTML={{
                __html: `
        @keyframes spin { 100% { transform: rotate(360deg); } }
      `}} />
        </div>
    );
};

const SelectionCard = ({ icon, title, desc, selected, onClick }) => (
    <div
        onClick={onClick}
        style={{
            padding: '1.25rem',
            borderRadius: '16px',
            border: selected ? '2px solid var(--primary)' : '2px solid var(--border-subtle)',
            background: selected ? 'var(--primary-glow)' : 'rgba(255,255,255,0.02)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            transition: 'all var(--transition-fast)'
        }}
    >
        <div style={{
            padding: '0.75rem',
            borderRadius: '12px',
            background: selected ? 'rgba(79, 70, 229, 0.2)' : 'rgba(255,255,255,0.05)',
            color: selected ? 'var(--primary)' : 'var(--text-secondary)'
        }}>
            {icon}
        </div>
        <div style={{ flex: 1 }}>
            <h4 style={{ fontSize: '1.125rem', marginBottom: '0.25rem' }}>{title}</h4>
            <p style={{ fontSize: '0.875rem', color: selected ? 'var(--text-primary)' : 'var(--text-secondary)' }}>{desc}</p>
        </div>
        {selected && <CheckCircle2 size={20} color="var(--primary)" />}
    </div>
);

export default Onboarding;
