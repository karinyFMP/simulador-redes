import React, { useState, useEffect } from 'react';
import { generateIPs } from '../../api/networkApi';
import { RefreshCw, CheckCircle, AlertTriangle } from 'lucide-react';

const IPComparison = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAnimating, setIsAnimating] = useState(false);

  const fetchNewIPs = async () => {
    setIsAnimating(true);
    try {
      const result = await generateIPs();
      setTimeout(() => {
        setData(result);
        setIsAnimating(false);
      }, 500); // tempo para o glitch visual
    } catch (err) {
      console.error(err);
      setIsAnimating(false);
    }
  };

  useEffect(() => {
    fetchNewIPs();
    // eslint-disable-next-line
  }, []);

  if (!data && loading) return <div className="cyber-panel text-center">Calculando entropia de endereçamento...</div>;

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
      <div className="cyber-panel" style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <h2 className="cyber-font text-gradient" style={{ marginBottom: '1rem' }}>MÓDULO 3: A BALANÇA</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
          A migração necessária. Compare o clássico IPv4, já exausto, com a vastidão matemática do IPv6.
        </p>
        
        <button className="cyber-btn purple" onClick={fetchNewIPs} disabled={isAnimating} style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
          <RefreshCw size={18} className={isAnimating ? "animate-spin" : ""} style={{ transition: 'transform 0.5s' }} /> 
          GERAR NOVOS IPs
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '2rem' }}>
        
        {/* Card IPv4 */}
        <div className={`cyber-panel ${isAnimating ? 'glitch-effect' : ''}`} style={{ borderColor: 'rgba(255, 51, 102, 0.5)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h3 className="cyber-font" style={{ color: '#ff3366', fontSize: '1.8rem', margin: 0 }}>IPv4</h3>
            <AlertTriangle color="#ff3366" size={32} />
          </div>

          <div style={{ 
            background: 'rgba(0,0,0,0.6)', padding: '1.5rem', borderRadius: '8px', 
            fontFamily: 'Orbitron', fontSize: '2rem', color: '#ff3366', textAlign: 'center',
            marginBottom: '2rem', letterSpacing: '2px', border: '1px solid rgba(255, 51, 102, 0.2)'
          }}>
            {data?.ipv4.address}
          </div>

          <div style={{ display: 'grid', gap: '1rem', fontSize: '0.95rem' }}>
            <InfoRow label="Total de Endereços" value={data?.ipv4.totalAddresses} sub={data?.ipv4.math} color="#ff3366" />
            <InfoRow label="Tamanho" value={`${data?.ipv4.bits} bits`} color="#ff3366" />
            <InfoRow label="Formato" value={data?.ipv4.format} color="#ff3366" />
            <InfoRow label="Cabeçalho" value={data?.ipv4.headerSize} color="#ff3366" />
            
            <div style={{ marginTop: '1rem', padding: '1rem', background: 'rgba(255,51,102,0.1)', borderRadius: '4px', borderLeft: '3px solid #ff3366' }}>
              <strong style={{ color: '#ff3366', display: 'block', marginBottom: '5px' }}>Problema Atual:</strong>
              <span style={{ color: 'var(--text-secondary)' }}>{data?.ipv4.shortcomings}</span>
            </div>
          </div>
        </div>

        {/* Card IPv6 */}
        <div className={`cyber-panel ${isAnimating ? 'glitch-effect' : ''}`} style={{ borderColor: 'var(--cyan-neon)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h3 className="cyber-font text-gradient" style={{ fontSize: '1.8rem', margin: 0 }}>IPv6</h3>
            <CheckCircle color="var(--cyan-neon)" size={32} />
          </div>

          <div style={{ 
            background: 'rgba(0,0,0,0.6)', padding: '1.5rem', borderRadius: '8px', 
            fontFamily: 'Orbitron', fontSize: '1.3rem', color: 'var(--cyan-neon)', textAlign: 'center',
            marginBottom: '2rem', letterSpacing: '1px', border: '1px solid rgba(0, 243, 255, 0.2)',
            wordBreak: 'break-all'
          }}>
            {data?.ipv6.address}
          </div>

          <div style={{ display: 'grid', gap: '1rem', fontSize: '0.95rem' }}>
            <InfoRow label="Total de Endereços" value={data?.ipv6.totalAddresses} sub={data?.ipv6.math} color="var(--cyan-neon)" />
            <InfoRow label="Tamanho" value={`${data?.ipv6.bits} bits`} color="var(--cyan-neon)" />
            <InfoRow label="Formato" value={data?.ipv6.format} color="var(--cyan-neon)" />
            <InfoRow label="Cabeçalho" value={data?.ipv6.headerSize} color="var(--cyan-neon)" />
            
            <div style={{ marginTop: '1rem', padding: '1rem', background: 'rgba(0,243,255,0.1)', borderRadius: '4px', borderLeft: '3px solid var(--cyan-neon)' }}>
              <strong style={{ color: 'var(--cyan-neon)', display: 'block', marginBottom: '5px' }}>Vantagens:</strong>
              <span style={{ color: 'var(--text-secondary)' }}>{data?.ipv6.improvements}</span>
            </div>
          </div>
        </div>

      </div>

      <style>{`
        .animate-spin { animation: spin 1s linear infinite; }
        @keyframes spin { 100% { transform: rotate(360deg); } }
        
        .glitch-effect {
          animation: glitch 0.3s cubic-bezier(.25, .46, .45, .94) both infinite;
          opacity: 0.7;
        }
        @keyframes glitch {
          0% { transform: translate(0) }
          20% { transform: translate(-2px, 2px) }
          40% { transform: translate(-2px, -2px) }
          60% { transform: translate(2px, 2px) }
          80% { transform: translate(2px, -2px) }
          100% { transform: translate(0) }
        }
      `}</style>
    </div>
  );
};

const InfoRow = ({ label, value, sub, color }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '0.5rem' }}>
    <span style={{ color: 'var(--text-secondary)' }}>{label}</span>
    <div style={{ textAlign: 'right' }}>
      <strong style={{ color }}>{value}</strong>
      {sub && <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{sub}</span>}
    </div>
  </div>
);

export default IPComparison;
