import React from 'react';
import { Target, TrendingUp, AlertCircle, Plus, ChevronRight, CheckCircle2 } from 'lucide-react';

const Budget = () => {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                <div>
                    <h1 style={{ marginBottom: '0.5rem' }}>Budget & Goals</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>Track your monthly spending limits and long-term targets.</p>
                </div>
                <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Plus size={18} /> New Goal
                </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
                {/* Active Goals Section */}
                <div style={{ gridColumn: 'span 2', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <h3 style={{ fontSize: '1.125rem' }}>Active Goals</h3>

                    {/* Goal Card 1 */}
                    <div className="card" style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', background: 'linear-gradient(90deg, rgba(79, 70, 229, 0.05) 0%, transparent 100%)' }}>
                        <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(79, 70, 229, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)', flexShrink: 0 }}>
                            <Target size={32} />
                        </div>
                        <div style={{ flex: 1 }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                <div>
                                    <h4 style={{ fontSize: '1.125rem', marginBottom: '0.25rem' }}>Build Emergency Fund</h4>
                                    <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Save ₦1,500,000 by Dec 2026</p>
                                </div>
                                <span style={{ fontWeight: 600, color: 'var(--primary)' }}>₦450,000</span>
                            </div>
                            <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', overflow: 'hidden', marginBottom: '0.5rem' }}>
                                <div style={{ width: '30%', height: '100%', background: 'var(--primary)', borderRadius: '4px' }} />
                            </div>
                            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>30% reached • You are on track! Keep it up. 🚀</p>
                        </div>
                    </div>

                    {/* Goal Card 2 */}
                    <div className="card" style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                        <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(16, 185, 129, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--secondary)', flexShrink: 0 }}>
                            <TrendingUp size={32} />
                        </div>
                        <div style={{ flex: 1 }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                <div>
                                    <h4 style={{ fontSize: '1.125rem', marginBottom: '0.25rem' }}>Grow My Investments</h4>
                                    <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Deposit ₦50,000 monthly</p>
                                </div>
                                <span style={{ fontWeight: 600, color: 'var(--secondary)' }}>₦10,000</span>
                            </div>
                            <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', overflow: 'hidden', marginBottom: '0.5rem' }}>
                                <div style={{ width: '20%', height: '100%', background: 'var(--secondary)', borderRadius: '4px' }} />
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <AlertCircle size={14} color="var(--accent)" />
                                <p style={{ fontSize: '0.75rem', color: 'var(--accent)' }}>Slightly behind pace for this month.</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Monthly Budget Summary */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <h3 style={{ fontSize: '1.125rem' }}>Monthly Categories</h3>

                    <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <BudgetLine title="Groceries" spent={45000} limit={60000} color="#10B981" />
                        <BudgetLine title="Eating Out" spent={28000} limit={30000} color="#F59E0B" />
                        <BudgetLine title="Transport" spent={35000} limit={30000} color="#F43F5E" />
                        <BudgetLine title="Entertainment" spent={15000} limit={20000} color="#3B82F6" />

                        <button className="btn-secondary" style={{ width: '100%', marginTop: '0.5rem' }}>
                            View All Categories
                        </button>
                    </div>
                </div>

            </div>
        </div>
    );
};

const BudgetLine = ({ title, spent, limit, color }) => {
    const percent = Math.min((spent / limit) * 100, 100);
    const isOver = spent > limit;

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.875rem' }}>
                <span style={{ fontWeight: 500 }}>{title}</span>
                <span style={{ color: isOver ? 'var(--accent)' : 'var(--text-secondary)' }}>
                    ₦{spent.toLocaleString()} / ₦{limit.toLocaleString()}
                </span>
            </div>
            <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.05)', borderRadius: '3px', overflow: 'hidden' }}>
                <div style={{ width: `${percent}%`, height: '100%', background: isOver ? 'var(--accent)' : color, borderRadius: '3px' }} />
            </div>
        </div>
    );
}

export default Budget;
