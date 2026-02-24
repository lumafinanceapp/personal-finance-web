import React from 'react';
import { ArrowUpRight, ArrowDownRight, Zap, RefreshCw, AlertCircle, Bot, TrendingUp, PieChart, Wallet, CreditCard, Activity, Target, ShieldCheck, ChevronRight, Bell, Sparkles } from 'lucide-react';
import { LineChart, Line, XAxis, Tooltip, ResponsiveContainer } from 'recharts';

// Mock data for the chart
const data = [
    { name: 'Mon', balance: 450000 },
    { name: 'Tue', balance: 435000 },
    { name: 'Wed', balance: 420000 },
    { name: 'Thu', balance: 405000 },
    { name: 'Fri', balance: 390000 },
    { name: 'Sat', balance: 385000 },
    { name: 'Sun', balance: 375000 },
];

const Dashboard = () => {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>

            {/* Header Section (from Inspo) */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '0.25rem', fontSize: '1.125rem' }}>Good morning, Tunde 👋</p>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: 500, marginBottom: '0.25rem' }}>Total Balance</h2>
                    <h1 style={{ fontSize: '3rem', color: 'var(--primary)', margin: 0, fontWeight: 700 }}>₦965,500</h1>
                </div>
                <div style={{ position: 'relative', padding: '0.75rem', borderRadius: '50%', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-subtle)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', width: '48px', height: '48px' }}>
                    <Bell size={24} color="var(--text-primary)" />
                    <div style={{ position: 'absolute', top: '12px', right: '14px', width: '8px', height: '8px', borderRadius: '50%', background: '#EF4444' }} />
                </div>
            </div>

            {/* AI Insight Card */}
            <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', alignItems: 'flex-start', gap: '1rem', border: '1px solid rgba(79, 70, 229, 0.3)', background: 'linear-gradient(90deg, rgba(79, 70, 229, 0.1) 0%, rgba(79, 70, 229, 0.02) 100%)' }}>
                <div style={{ padding: '0.75rem', background: 'var(--primary)', borderRadius: '50%', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Bot size={20} />
                </div>
                <div>
                    <h4 style={{ color: 'var(--primary)', marginBottom: '0.25rem', fontSize: '0.875rem', fontWeight: 600 }}>Luma Insights</h4>
                    <p style={{ color: 'var(--text-primary)', lineHeight: 1.5, fontSize: '1rem' }}>
                        You spent 15% less on dining out this week. Great job staying on track with your "Build Emergency Fund" goal!
                    </p>
                </div>
            </div>

            {/* Top Row: Hero Stats & Credit Score */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem' }}>

                {/* Balance History Card with Chart */}
                <div className="card" style={{ gridColumn: 'span 2', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <div>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '0.5rem' }}>Cash Flow Trend</p>
                            <h2 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>₦375,000</h2>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', color: 'var(--secondary)' }}>
                                <ArrowUpRight size={16} /> <span>+2.4% vs last week</span>
                            </div>
                        </div>
                        <button className="btn-secondary" style={{ padding: '0.5rem', borderRadius: '50%' }}>
                            <RefreshCw size={16} />
                        </button>
                    </div>

                    <div style={{ height: '140px', marginTop: 'auto' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={data}>
                                <XAxis dataKey="name" hide />
                                <Tooltip
                                    contentStyle={{ background: 'var(--bg-dark)', border: 'var(--glass-border)', borderRadius: '8px' }}
                                    itemStyle={{ color: 'var(--primary)' }}
                                />
                                <Line type="monotone" dataKey="balance" stroke="var(--primary)" strokeWidth={3} dot={false} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Safe to Spend Widget */}
                <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: 'linear-gradient(180deg, rgba(79, 70, 229, 0.1) 0%, rgba(79, 70, 229, 0.02) 100%)' }}>
                    <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary)', marginBottom: '1rem' }}>
                            <Zap size={20} /> <span style={{ fontWeight: 600 }}>Safe to Spend</span>
                        </div>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '0.5rem' }}>Available until Feb 28th</p>
                        <h2 style={{ fontSize: '2rem', color: 'white' }}>₦142,000</h2>
                    </div>

                    <div style={{ marginTop: '1.5rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
                            <span>Buffer Protected</span>
                            <span>₦50k</span>
                        </div>
                        <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', overflow: 'hidden' }}>
                            <div style={{ width: '65%', height: '100%', background: 'var(--secondary)', borderRadius: '3px' }} />
                        </div>
                        <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.75rem' }}>
                            Upcoming bills: <span style={{ color: 'white' }}>DSTV (₦9k)</span>
                        </p>
                    </div>
                </div>

                {/* Credit Score Widget */}
                <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--secondary)' }}>
                            <ShieldCheck size={20} /> <span style={{ fontWeight: 600 }}>Credit Score</span>
                        </div>
                        <span style={{ fontSize: '0.75rem', color: 'var(--secondary)', background: 'rgba(16, 185, 129, 0.1)', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>Excellent</span>
                    </div>

                    <div style={{ textAlign: 'center', margin: '1rem 0' }}>
                        <div style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                            <svg width="120" height="60" viewBox="0 0 120 60" style={{ overflow: 'visible' }}>
                                <path d="M 10 60 A 50 50 0 0 1 110 60" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="12" strokeLinecap="round" />
                                <path d="M 10 60 A 50 50 0 0 1 110 60" fill="none" stroke="var(--secondary)" strokeWidth="12" strokeLinecap="round" strokeDasharray="157" strokeDashoffset="31.4" />
                            </svg>
                            <div style={{ position: 'absolute', bottom: '0', textAlign: 'center' }}>
                                <h2 style={{ fontSize: '2rem', lineHeight: '1', margin: 0 }}>780</h2>
                            </div>
                        </div>
                    </div>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textAlign: 'center' }}>+15 pts since last month</p>
                </div>
            </div>

            {/* Middle Row: Actions, Accounts, Goals */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem' }}>

                {/* Quick Actions */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <h3 style={{ fontSize: '1.125rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        Actions
                    </h3>
                    <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem', cursor: 'pointer', flex: 1 }}>
                        <div style={{ padding: '0.75rem', background: 'rgba(16, 185, 129, 0.1)', color: 'var(--secondary)', borderRadius: '12px' }}>
                            <TrendingUp size={20} />
                        </div>
                        <span style={{ fontWeight: 500 }}>Invest</span>
                        <ChevronRight size={16} color="var(--text-muted)" style={{ marginLeft: 'auto' }} />
                    </div>
                    <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem', cursor: 'pointer', flex: 1 }}>
                        <div style={{ padding: '0.75rem', background: 'rgba(79, 70, 229, 0.1)', color: 'var(--primary)', borderRadius: '12px' }}>
                            <PieChart size={20} />
                        </div>
                        <span style={{ fontWeight: 500 }}>Budget</span>
                        <ChevronRight size={16} color="var(--text-muted)" style={{ marginLeft: 'auto' }} />
                    </div>
                </div>

                {/* Connected Accounts */}
                <div style={{ gridColumn: 'span 2', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <h3 style={{ fontSize: '1.125rem' }}>Your Accounts</h3>
                        <button style={{ background: 'none', border: 'none', color: 'var(--primary)', fontWeight: 600, cursor: 'pointer', fontFamily: 'Outfit' }}>See All</button>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', flex: 1 }}>
                        <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flex: 1 }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <div style={{ padding: '0.75rem', background: 'rgba(255,255,255,0.05)', borderRadius: '12px' }}>
                                    <Wallet size={20} />
                                </div>
                                <span style={{ fontWeight: 500 }}>GTB Savings</span>
                            </div>
                            <span style={{ fontWeight: 600, fontSize: '1.125rem' }}>₦840,000</span>
                        </div>
                        <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flex: 1 }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <div style={{ padding: '0.75rem', background: 'rgba(255,255,255,0.05)', borderRadius: '12px' }}>
                                    <CreditCard size={20} />
                                </div>
                                <span style={{ fontWeight: 500 }}>Kuda Wallet</span>
                            </div>
                            <span style={{ fontWeight: 600, fontSize: '1.125rem' }}>₦125,500</span>
                        </div>
                    </div>
                </div>

                {/* Goal Progress Tracker */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <h3 style={{ fontSize: '1.125rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        Top Goal <Target size={18} color="var(--text-muted)" />
                    </h3>
                    <div className="card" style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                        <p style={{ fontWeight: 500, marginBottom: '0.25rem' }}>Emergency Fund</p>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '1rem' }}>Save ₦1.5M</p>

                        <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', overflow: 'hidden', marginBottom: '0.5rem' }}>
                            <div style={{ width: '30%', height: '100%', background: 'linear-gradient(90deg, var(--primary), var(--secondary))', borderRadius: '4px' }} />
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem' }}>
                            <span style={{ color: 'var(--primary)', fontWeight: 600 }}>₦450k</span>
                            <span style={{ color: 'var(--text-muted)' }}>30%</span>
                        </div>
                    </div>
                </div>

            </div>

            {/* Bottom Row: Insights & Activity */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', marginBottom: '2rem' }}>

                {/* Diagnostics Feed */}
                <div style={{ gridColumn: 'span 2' }}>
                    <h3 style={{ marginBottom: '1rem' }}>Prioritized Insights</h3>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.5rem' }}>
                        <InsightCard
                            icon={<AlertCircle color="var(--accent)" />}
                            title="Unusual Spending Spiked"
                            description="You spent ₦67,000 on Jan 14. This is driven by a ₦55,000 transfer to Sule Builders. 3x usual."
                            actionLabel="Review Transactions"
                            variant="alert"
                        />
                        <InsightCard
                            icon={<RefreshCw color="var(--primary)" />}
                            title="Upcoming Subscription"
                            description="Netflix (₦4,600) is due tomorrow. You have 8 recurring payments totaling ₦24,500/mo."
                            actionLabel="Manage Subscriptions"
                        />
                    </div>
                </div>

                {/* Recent Activity Mini-Feed */}
                <div>
                    <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        Recent Activity
                        <button style={{ background: 'none', border: 'none', color: 'var(--text-muted)', fontSize: '0.875rem', cursor: 'pointer' }}>View All</button>
                    </h3>
                    <div className="glass-panel" style={{ padding: '0.5rem 0', display: 'flex', flexDirection: 'column' }}>
                        <ActivityItem icon={<AlertCircle size={16} />} title="Netflix" amount="-₦4,600" time="10:20 AM" color="var(--text-primary)" bg="rgba(255,255,255,0.05)" />
                        <ActivityItem icon={<ArrowDownRight size={16} />} title="Bank Transfer" amount="+₦15,000" time="Yesterday" color="var(--secondary)" bg="rgba(16, 185, 129, 0.1)" />
                        <ActivityItem icon={<CreditCard size={16} />} title="Uber Ride" amount="-₦3,200" time="Jan 14" color="var(--text-primary)" bg="rgba(255,255,255,0.05)" />
                        <ActivityItem icon={<Activity size={16} />} title="Goal Deposit" amount="-₦10,000" time="Jan 12" color="var(--primary)" bg="rgba(79, 70, 229, 0.1)" />
                    </div>
                </div>
            </div>

            {/* Ways to Save Section */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
                <h3 style={{ fontSize: '1.125rem' }}>Ways to Save</h3>
                <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ flex: 1, paddingRight: '1rem' }}>
                        <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Lower your bills</h3>
                        <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>We have a 90% success rate lowering bills. Tap to find out how.</p>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <button className="btn-primary" style={{ flex: 1, padding: '0.75rem', borderRadius: '8px' }}>Lower bills</button>
                            <button className="btn-secondary" style={{ flex: 1, padding: '0.75rem', borderRadius: '8px', background: 'transparent' }}>Manage/History</button>
                        </div>
                    </div>
                    <div style={{ padding: '1.5rem', background: 'rgba(255,255,255,0.05)', borderRadius: '16px' }}>
                        <Target size={48} color="var(--primary)" />
                    </div>
                </div>
            </div>

            {/* Opportunities Section */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
                <h3 style={{ fontSize: '1.125rem' }}>Opportunities</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.5rem' }}>
                    <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(239, 68, 68, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <span style={{ fontSize: '24px' }}>🚗</span>
                        </div>
                        <div>
                            <h4 style={{ fontSize: '1.125rem', marginBottom: '0.25rem' }}>Save On Car Insurance</h4>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', lineHeight: 1.5 }}>On average Luma users save 28% on their car insurance bill.</p>
                        </div>
                        <button className="btn-secondary" style={{ marginTop: 'auto', padding: '0.75rem', borderRadius: '8px' }}>Find Savings Now</button>
                    </div>
                    <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(245, 158, 11, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <span style={{ fontSize: '24px' }}>💡</span>
                        </div>
                        <div>
                            <h4 style={{ fontSize: '1.125rem', marginBottom: '0.25rem' }}>Lower Your Energy</h4>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', lineHeight: 1.5 }}>Save up to ₦593/yr on your energy bill with Arcadia.</p>
                        </div>
                        <button className="btn-secondary" style={{ marginTop: 'auto', padding: '0.75rem', borderRadius: '8px' }}>Compare Rates</button>
                    </div>
                </div>
            </div>

            {/* Perks Section */}
            <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <h3 style={{ fontSize: '1.125rem' }}>Perks for you</h3>
                        <span style={{ background: 'rgba(79, 70, 229, 0.1)', color: 'var(--primary)', fontSize: '0.75rem', padding: '0.25rem 0.5rem', borderRadius: '4px', fontWeight: 600 }}>New</span>
                    </div>
                    <div style={{ padding: '0.5rem', background: 'rgba(245, 158, 11, 0.1)', borderRadius: '8px' }}>
                        <Sparkles size={16} color="#F59E0B" />
                    </div>
                </div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', lineHeight: 1.5 }}>
                    Explore what our partners have to offer so you can save on bills, and discover money saving tools.
                </p>
                <button style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', border: 'none', color: 'var(--text-primary)', cursor: 'pointer', marginTop: '0.5rem' }}>
                    <span style={{ fontWeight: 600 }}>Explore Perks</span>
                    <ChevronRight size={20} color="var(--text-muted)" />
                </button>
            </div>

        </div >
    );
};

const InsightCard = ({ icon, title, description, actionLabel, variant = 'default' }) => {
    const borderColor = variant === 'alert' ? 'rgba(244, 63, 94, 0.3)' : 'var(--border-subtle)';
    const bgGlow = variant === 'alert' ? 'rgba(244, 63, 94, 0.05)' : 'var(--bg-card)';

    return (
        <div className="card" style={{ border: `1px solid ${borderColor}`, background: bgGlow, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ padding: '0.5rem', background: 'rgba(255,255,255,0.05)', borderRadius: '8px' }}>
                    {icon}
                </div>
                <h4 style={{ fontSize: '1.125rem' }}>{title}</h4>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', lineHeight: '1.5' }}>
                {description}
            </p>
            <div style={{ marginTop: 'auto', paddingTop: '1rem' }}>
                <button className="btn-secondary" style={{ width: '100%', fontSize: '0.875rem' }}>
                    {actionLabel}
                </button>
            </div>
        </div>
    )
}

const ActivityItem = ({ icon, title, amount, time, color, bg }) => (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem 1.5rem', borderBottom: 'var(--border-subtle)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: bg, color: color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {icon}
            </div>
            <div>
                <p style={{ fontWeight: 500, fontSize: '0.875rem', marginBottom: '0.125rem' }}>{title}</p>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{time}</p>
            </div>
        </div>
        <span style={{ fontWeight: 600, fontSize: '0.875rem', color: color === 'var(--secondary)' ? color : 'var(--text-primary)' }}>{amount}</span>
    </div>
);

export default Dashboard;
