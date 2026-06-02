import React from 'react';
import { Info } from 'lucide-react';

const LayerCard = ({ layerName, data, color, index, isOpen }) => {
  if (!isOpen) return null;

  return (
    <div style={{
      background: 'rgba(0,0,0,0.6)',
      border: `1px solid ${color}`,
      borderRadius: '8px',
      padding: '1.5rem',
      marginTop: '1rem',
      position: 'relative',
      animation: 'slide-in 0.4s ease forwards',
      boxShadow: `0 4px 15px rgba(0,0,0,0.3), inset 0 0 20px ${color}22`,
      opacity: 0,
      transform: 'translateY(20px)',
      animationDelay: `${index * 0.15}s`
    }}>
      <h3 className="cyber-font" style={{ color, margin: '0 0 1rem 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
        {layerName}
        <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>({data.protocol})</span>
      </h3>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', fontSize: '0.9rem' }}>
        {Object.entries(data).map(([key, value]) => {
          if (key === 'description' || key === 'protocol' || typeof value === 'object') return null;
          return (
            <div key={key}>
              <span style={{ color: 'var(--text-secondary)', display: 'block', fontSize: '0.75rem', textTransform: 'uppercase' }}>
                {key}
              </span>
              <span style={{ color: 'var(--text-primary)', wordBreak: 'break-all' }}>
                {String(value)}
              </span>
            </div>
          );
        })}
      </div>

      <div style={{
        marginTop: '1.5rem',
        padding: '1rem',
        background: 'rgba(255,255,255,0.05)',
        borderRadius: '4px',
        borderLeft: `3px solid ${color}`,
        display: 'flex',
        gap: '10px',
        alignItems: 'flex-start'
      }}>
        <Info size={18} color={color} style={{ flexShrink: 0, marginTop: '2px' }} />
        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.5 }}>
          {data.description}
        </p>
      </div>

      <style>{`
        @keyframes slide-in {
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default LayerCard;
