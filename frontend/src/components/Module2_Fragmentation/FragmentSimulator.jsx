import React, { useEffect, useState } from 'react';
import { Settings, Zap, ArrowRight, ShieldAlert } from 'lucide-react';
import { calculateFragmentation } from '../../api/networkApi';

const FragmentSimulator = () => {
  const [packetSize, setPacketSize] = useState(2000);
  const [mtu, setMtu] = useState(1500);
  const [result, setResult] = useState(null);
  const [isSimulating, setIsSimulating] = useState(false);
  const [error, setError] = useState('');

  const handleSimulate = async () => {
    if (packetSize < 68 || mtu < 68) {
      setError('Valores devem ser maiores que 68 (MTU mínimo)');
      return;
    }
    if (packetSize > 65535) {
      setError('Tamanho do pacote excede limite do IPv4 (65535 bytes)');
      return;
    }
    
    setError('');
    setIsSimulating(true);
    setResult(null);

    try {
      const data = await calculateFragmentation(packetSize, mtu);
      // Simula um tempo de animação passando pelo cano
      setTimeout(() => {
        setResult(data);
        setIsSimulating(false);
      }, 1500);
    } catch (err) {
      setError(err.response?.data?.error || 'Erro na simulação');
      setIsSimulating(false);
    }
  };

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', width: '100%' }}>
      <div className="cyber-panel" style={{ marginBottom: '2rem' }}>
        <h2 className="cyber-font text-gradient" style={{ marginBottom: '1rem' }}>MÓDULO 2: O DESFILADEIRO</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
          Simule a fragmentação IPv4. Defina o tamanho do pacote e veja o que acontece quando ele tenta passar por um enlace com MTU menor.
        </p>

        <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', alignItems: 'flex-end', marginBottom: '2rem' }}>
          <div style={{ flex: 1, minWidth: '200px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--cyan-neon)', marginBottom: '8px' }}>
              <Zap size={16} /> Tamanho do Pacote (Bytes)
            </label>
            <input 
              type="number" 
              className="cyber-input" 
              style={{ width: '100%' }}
              value={packetSize}
              onChange={(e) => setPacketSize(Number(e.target.value))}
            />
          </div>
          
          <div style={{ flex: 1, minWidth: '200px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--purple-neon)', marginBottom: '8px' }}>
              <Settings size={16} /> MTU do Enlace (Bytes)
            </label>
            <input 
              type="number" 
              className="cyber-input" 
              style={{ width: '100%', borderColor: 'var(--purple-neon)' }}
              value={mtu}
              onChange={(e) => setMtu(Number(e.target.value))}
            />
          </div>

          <button className="cyber-btn" onClick={handleSimulate} disabled={isSimulating}>
            {isSimulating ? 'PROCESSANDO...' : 'ENVIAR PACOTE'}
          </button>
        </div>

        {error && (
          <div style={{ color: '#ff3366', padding: '1rem', background: 'rgba(255,51,102,0.1)', borderRadius: '4px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <ShieldAlert size={20} /> {error}
          </div>
        )}
      </div>

      {/* Visualização da simulação (O Cano) */}
      <div className="cyber-panel" style={{ minHeight: '300px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
        
        {/* O Cano (Visual) */}
        <div style={{ 
          width: '60%', height: '100px', 
          border: '2px solid var(--purple-neon)',
          borderLeft: 'none', borderRight: 'none',
          position: 'absolute', top: '50%', transform: 'translateY(-50%)',
          background: 'rgba(181, 55, 242, 0.05)',
          display: 'flex', justifyContent: 'center', alignItems: 'center',
          boxShadow: 'inset 0 0 20px rgba(181, 55, 242, 0.2)'
        }}>
          <span style={{ position: 'absolute', top: '-25px', color: 'var(--purple-neon)' }}>MTU: {mtu}</span>
        </div>

        {isSimulating && (
          <div style={{
            position: 'absolute',
            left: '0',
            top: '50%',
            transform: 'translateY(-50%)',
            width: '80px', height: '80px',
            background: 'var(--cyan-neon)',
            boxShadow: '0 0 20px var(--cyan-neon)',
            animation: 'move-packet 1.5s linear forwards'
          }} />
        )}

        {result && !isSimulating && (
          <div style={{ width: '100%', zIndex: 1, marginTop: '120px' }}>
            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
              <h3 style={{ color: result.needsFragmentation ? '#ffcc00' : 'var(--cyan-neon)' }}>
                {result.needsFragmentation ? '⚠️ PACOTE FRAGMENTADO!' : '✅ PASSAGEM LIVRE!'}
              </h3>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center' }}>
              {result.fragments.map((frag, idx) => (
                <div key={idx} style={{
                  background: 'rgba(0,0,0,0.8)',
                  border: '1px solid var(--cyan-neon)',
                  borderRadius: '8px',
                  padding: '1rem',
                  width: '220px',
                  boxShadow: '0 4px 10px rgba(0,0,0,0.5)',
                  animation: 'fade-in 0.5s ease forwards',
                  animationDelay: `${idx * 0.1}s`,
                  opacity: 0
                }}>
                  <h4 style={{ color: 'var(--cyan-neon)', margin: '0 0 10px 0', borderBottom: '1px solid rgba(0,243,255,0.2)', paddingBottom: '5px' }}>
                    Fragmento {frag.index}
                  </h4>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-primary)', display: 'grid', gap: '8px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: 'var(--text-secondary)' }}>Tamanho (Total):</span>
                      <span>{frag.totalSize} B</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: 'var(--text-secondary)' }}>Payload IP:</span>
                      <span>{frag.payloadSize} B</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: 'var(--text-secondary)' }}>Offset (Bytes):</span>
                      <span>{frag.fragmentOffset}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', color: frag.moreFragments ? '#ffcc00' : '#37f28b' }}>
                      <span>More Fragments (MF):</span>
                      <strong>{frag.moreFragments ? '1 (Sim)' : '0 (Não)'}</strong>
                    </div>
                  </div>
                  {/* Visual bar indicating portion of original packet */}
                  <div style={{ width: '100%', height: '4px', background: '#333', marginTop: '10px', borderRadius: '2px', overflow: 'hidden' }}>
                    <div style={{ width: `${frag.percentOfOriginal}%`, height: '100%', background: 'var(--cyan-neon)' }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
      <style>{`
        @keyframes move-packet {
          0% { left: 0; opacity: 1; transform: translateY(-50%) scale(1); }
          50% { left: 40%; opacity: 1; transform: translateY(-50%) scale(1); }
          60% { left: 50%; opacity: 0; transform: translateY(-50%) scale(1.5); }
          100% { left: 100%; opacity: 0; transform: translateY(-50%) scale(0); }
        }
        @keyframes fade-in {
          to { opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default FragmentSimulator;
