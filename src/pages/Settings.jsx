import React, { useState } from 'react';
import { Moon, Sun } from 'lucide-react';

const Settings = () => {
    const [theme, setTheme] = useState(localStorage.getItem('luma-theme') || 'dark');

    const handleThemeChange = (newTheme) => {
        setTheme(newTheme);
        localStorage.setItem('luma-theme', newTheme);
        document.documentElement.setAttribute('data-theme', newTheme);
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div>
                <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Settings</h2>
                <p style={{ color: 'var(--text-secondary)' }}>Manage your app preferences</p>
            </div>

            <div className="glass-panel" style={{ padding: '2rem' }}>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>Appearance</h3>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem', maxWidth: '400px' }}>
                    <ThemeOption
                        icon={<Moon size={24} />}
                        label="Dark"
                        isActive={theme === 'dark'}
                        onClick={() => handleThemeChange('dark')}
                    />
                    <ThemeOption
                        icon={<Sun size={24} />}
                        label="Light"
                        isActive={theme === 'light'}
                        onClick={() => handleThemeChange('light')}
                    />
                </div>
            </div>
        </div>
    );
};

const ThemeOption = ({ icon, label, isActive, onClick }) => (
    <button
        onClick={onClick}
        style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '1rem',
            padding: '1.5rem',
            background: isActive ? 'var(--primary-glow)' : 'var(--bg-card)',
            border: isActive ? '2px solid var(--primary)' : '2px solid var(--border-subtle)',
            borderRadius: '16px',
            color: isActive ? 'var(--primary)' : 'var(--text-secondary)',
            cursor: 'pointer',
            transition: 'all var(--transition-fast)'
        }}
    >
        {icon}
        <span style={{ fontWeight: 600, fontSize: '1rem', color: isActive ? 'var(--text-primary)' : 'inherit' }}>{label}</span>
    </button>
);

export default Settings;
