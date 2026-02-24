import React from 'react';
import { Search, Filter, RefreshCw, ShoppingBag, Coffee, Car, Smartphone } from 'lucide-react';

const mockTransactions = [
    { id: 1, merchant: "Netflix", category: "Subscriptions", amount: -4600, date: "Today, 10:23 AM", icon: <Smartphone size={18} /> },
    { id: 2, merchant: "Bolt Ride", category: "Transport", amount: -3200, date: "Yesterday, 6:45 PM", icon: <Car size={18} /> },
    { id: 3, merchant: "Shoprite", category: "Groceries", amount: -28500, date: "Jan 14, 2:15 PM", icon: <ShoppingBag size={18} /> },
    { id: 4, merchant: "KFC", category: "Eating Out", amount: -6500, date: "Jan 12, 1:30 PM", icon: <Coffee size={18} /> },
    { id: 5, merchant: "Salary - Acme Corp", category: "Salary", amount: 185000, date: "Jan 25, 8:00 AM", icon: <RefreshCw size={18} />, isIncome: true },
];

const Transactions = () => {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                <div>
                    <h1 style={{ marginBottom: '0.5rem' }}>Transactions</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>Review and manage your spending data.</p>
                </div>
                <button className="btn-primary">Add Manual Entry</button>
            </div>

            <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', gap: '1rem' }}>
                <div style={{ flex: 1, position: 'relative' }}>
                    <Search size={20} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                    <input
                        type="text"
                        placeholder="Search merchants, categories, or amounts..."
                        style={{
                            width: '100%', padding: '0.875rem 1rem 0.875rem 3rem', background: 'rgba(255,255,255,0.05)',
                            border: 'var(--border-subtle)', borderRadius: '12px', color: 'white', outline: 'none'
                        }}
                    />
                </div>
                <button className="btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Filter size={20} /> Filters
                </button>
            </div>

            <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                    {mockTransactions.map((tx, i) => (
                        <div key={tx.id} style={{
                            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                            padding: '1.25rem 1.5rem',
                            borderBottom: i !== mockTransactions.length - 1 ? 'var(--border-subtle)' : 'none',
                            transition: 'background var(--transition-fast)'
                        }}
                            onMouseOver={(e) => e.currentTarget.style.background = 'var(--bg-card-hover)'}
                            onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
                        >
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
                                <div style={{
                                    width: '44px', height: '44px', borderRadius: '12px',
                                    background: tx.isIncome ? 'rgba(16, 185, 129, 0.1)' : 'rgba(255, 255, 255, 0.05)',
                                    color: tx.isIncome ? 'var(--secondary)' : 'var(--text-secondary)',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center'
                                }}>
                                    {tx.icon}
                                </div>
                                <div>
                                    <p style={{ fontWeight: 600, fontSize: '1rem', marginBottom: '0.25rem' }}>{tx.merchant}</p>
                                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', background: 'rgba(255,255,255,0.05)', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>
                                        {tx.category}
                                    </span>
                                </div>
                            </div>

                            <div style={{ textAlign: 'right' }}>
                                <p style={{
                                    fontWeight: 600, fontSize: '1.125rem', marginBottom: '0.25rem',
                                    color: tx.isIncome ? 'var(--secondary)' : 'white'
                                }}>
                                    {tx.isIncome ? '+' : ''}₦{Math.abs(tx.amount).toLocaleString()}
                                </p>
                                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{tx.date}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

        </div>
    );
};

export default Transactions;
