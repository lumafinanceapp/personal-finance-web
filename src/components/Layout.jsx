import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Home, PieChart, Activity, MessageSquare, Settings, LogOut } from 'lucide-react';
import '../index.css';

const Layout = ({ children }) => {
  const navigate = useNavigate();

  return (
    <div className="app-container" style={{ display: 'flex', minHeight: '100vh', alignItems: 'flex-start' }}>
      {/* Sidebar Navigation */}
      <nav className="glass-panel" style={{ width: '250px', margin: '1rem', padding: '2rem 1rem', display: 'flex', flexDirection: 'column', position: 'sticky', top: '1rem', height: 'calc(100vh - 2rem)', overflowY: 'auto' }}>
        <div style={{ marginBottom: '3rem', padding: '0 1rem' }}>
          <h2 className="text-gradient" style={{ fontSize: '1.5rem' }}>Luma Finance</h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
          <NavItem to="/" icon={<Home size={20} />} label="Dashboard" />
          <NavItem to="/transactions" icon={<Activity size={20} />} label="Transactions" />
          <NavItem to="/budget" icon={<PieChart size={20} />} label="Budget & Goals" />
          <NavItem to="/coach" icon={<MessageSquare size={20} />} label="AI Coach" />
          <NavItem to="/settings" icon={<Settings size={20} />} label="Settings" />
        </div>

        <div style={{ marginTop: 'auto', padding: '1rem' }}>
          <button
            onClick={() => navigate('/auth')}
            style={{
              background: 'transparent', border: 'none', color: 'var(--text-muted)',
              display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer',
              fontSize: '1rem', fontWeight: 500, fontFamily: 'Outfit'
            }}>
            <LogOut size={20} /> Logout
          </button>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="main-content">
        <header style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', marginBottom: '2rem' }}>
          <div className="glass-panel" style={{ padding: '0.5rem 1rem', display: 'flex', alignItems: 'center', gap: '1rem', borderRadius: '30px' }}>
            <div style={{ textAlign: 'right' }}>
              <p style={{ fontSize: '0.875rem', fontWeight: 600 }}>Tunde Alabi</p>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Free Plan</p>
            </div>
            <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--primary), var(--secondary))' }} />
          </div>
        </header>

        <div className="animate-slide-up">
          {children}
        </div>
      </main>
    </div>
  );
};

const NavItem = ({ to, icon, label }) => {
  return (
    <NavLink
      to={to}
      style={({ isActive }) => ({
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
        padding: '0.875rem 1rem',
        borderRadius: '12px',
        textDecoration: 'none',
        color: isActive ? 'white' : 'var(--text-secondary)',
        background: isActive ? 'rgba(79, 70, 229, 0.15)' : 'transparent',
        border: isActive ? '1px solid rgba(79, 70, 229, 0.3)' : '1px solid transparent',
        transition: 'all var(--transition-fast)',
        fontFamily: 'Outfit, sans-serif',
        fontWeight: isActive ? 600 : 500
      })}
    >
      {icon}
      <span>{label}</span>
    </NavLink>
  );
};

export default Layout;
