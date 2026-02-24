import React, { useState } from 'react';
import { Send, Bot, User, Sparkles } from 'lucide-react';

const CoachChat = () => {
    const [messages, setMessages] = useState([
        {
            id: 1,
            sender: 'ai',
            text: 'Good morning! I noticed your transport spending is 15% higher this week. Would you like to see a breakdown?'
        }
    ]);
    const [input, setInput] = useState('');

    const handleSend = (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        // Add user message
        const newMsg = { id: messages.length + 1, sender: 'user', text: input };
        setMessages(prev => [...prev, newMsg]);
        setInput('');

        // Mock AI response
        setTimeout(() => {
            setMessages(prev => [...prev, {
                id: prev.length + 2,
                sender: 'ai',
                text: "I can certainly help with that. Looking at your last 30 days, you spent ₦28,000 on Bolt rides. Setting a N20k monthly cap could help save ₦8,000."
            }]);
        }, 1000);
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 120px)', gap: '1rem' }}>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                <div style={{ padding: '0.75rem', background: 'var(--primary-glow)', borderRadius: '12px', color: 'var(--primary)' }}>
                    <Sparkles size={24} />
                </div>
                <div>
                    <h2>Your AI Finance Coach</h2>
                    <p style={{ color: 'var(--text-secondary)' }}>Ask me anything about your spending, bills, or goals.</p>
                </div>
            </div>

            <div className="glass-panel" style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>

                {/* Chat History */}
                <div style={{ flex: 1, overflowY: 'auto', padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    {messages.map(msg => (
                        <div key={msg.id} style={{
                            display: 'flex',
                            gap: '1rem',
                            alignItems: 'flex-start',
                            flexDirection: msg.sender === 'user' ? 'row-reverse' : 'row'
                        }}>

                            <div style={{
                                width: '36px', height: '36px', borderRadius: '50%',
                                background: msg.sender === 'user' ? 'var(--secondary)' : 'var(--primary)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
                            }}>
                                {msg.sender === 'user' ? <User size={18} color="white" /> : <Bot size={18} color="white" />}
                            </div>

                            <div style={{
                                background: msg.sender === 'user' ? 'var(--bg-card-hover)' : 'rgba(79, 70, 229, 0.1)',
                                padding: '1rem 1.25rem',
                                borderRadius: '16px',
                                border: msg.sender === 'user' ? 'var(--border-subtle)' : '1px solid rgba(79, 70, 229, 0.2)',
                                maxWidth: '75%',
                                lineHeight: '1.5'
                            }}>
                                {msg.text}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Input Area */}
                <div style={{ padding: '1.5rem', borderTop: 'var(--border-subtle)', background: 'rgba(0,0,0,0.2)' }}>
                    <form onSubmit={handleSend} style={{ display: 'flex', gap: '1rem' }}>
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="e.g., What bills are due this week?"
                            style={{
                                flex: 1,
                                background: 'rgba(255,255,255,0.05)',
                                border: 'var(--border-subtle)',
                                borderRadius: '12px',
                                padding: '1rem',
                                color: 'white',
                                fontFamily: 'Inter, sans-serif',
                                fontSize: '1rem',
                                outline: 'none'
                            }}
                        />
                        <button type="submit" className="btn-primary" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 1.5rem' }}>
                            <Send size={20} />
                        </button>
                    </form>

                    {/* Quick Prompts */}
                    <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem', overflowX: 'auto', paddingBottom: '0.5rem' }}>
                        {['What can I safely spend?', 'Why did I overspend last week?', 'Show my upcoming bills'].map(prompt => (
                            <button
                                key={prompt}
                                onClick={() => setInput(prompt)}
                                className="btn-secondary"
                                style={{ fontSize: '0.75rem', padding: '0.5rem 1rem', whiteSpace: 'nowrap' }}
                            >
                                {prompt}
                            </button>
                        ))}
                    </div>

                </div>
            </div>

        </div>
    );
};

export default CoachChat;
