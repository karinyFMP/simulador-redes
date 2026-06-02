import React from 'react';
import { Layers, Activity, Globe } from 'lucide-react';

const Navbar = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: 'module1', label: 'Raio-X (Encapsulamento)', icon: Layers },
    { id: 'module2', label: 'Desfiladeiro (Fragmentação)', icon: Activity },
    { id: 'module3', label: 'Balança (IPv4 vs IPv6)', icon: Globe },
  ];

  return (
    <nav style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '1.5rem 3rem',
      borderBottom: '1px solid rgba(0, 243, 255, 0.2)',
      background: 'rgba(10, 10, 15, 0.8)',
      backdropFilter: 'blur(10px)',
      position: 'sticky',
      top: 0,
      zIndex: 100
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
        <div style={{
          width: '40px', height: '40px', 
          background: 'var(--cyan-neon)', 
          borderRadius: '8px',
          display: 'flex', justifyContent: 'center', alignItems: 'center',
          boxShadow: '0 0 15px rgba(0,243,255,0.4)'
        }}>
          <Globe size={24} color="var(--bg-dark)" />
        </div>
        <h1 className="cyber-font text-gradient" style={{ fontSize: '1.5rem', margin: 0 }}>
          NET_SIM_V1
        </h1>
      </div>

      <div style={{ display: 'flex', gap: '1rem' }}>
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                background: 'transparent',
                border: 'none',
                color: isActive ? 'var(--cyan-neon)' : 'var(--text-secondary)',
                fontFamily: 'Orbitron',
                fontSize: '0.9rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px 16px',
                borderBottom: isActive ? '2px solid var(--cyan-neon)' : '2px solid transparent',
                transition: 'all 0.3s'
              }}
            >
              <Icon size={18} />
              {tab.label}
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default Navbar;
