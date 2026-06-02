import React, { useState, useEffect } from 'react';
import { fetchPacketInfo } from '../../api/networkApi';
import LayerCard from './LayerCard';
import { Box, RefreshCw } from 'lucide-react';

const PacketViewer = () => {
  const [packetData, setPacketData] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadPacket = async () => {
    setLoading(true);
    setIsOpen(false);
    try {
      const data = await fetchPacketInfo();
      setPacketData(data);
      setError(null);
    } catch (err) {
      setError('Erro ao carregar dados do pacote. O backend está rodando?');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPacket();
  }, []);

  if (loading) return <div className="cyber-panel text-center">Iniciando varredura quântica de rede...</div>;
  if (error) return <div className="cyber-panel" style={{ color: 'red' }}>{error}</div>;

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', width: '100%' }}>
      <div className="cyber-panel" style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <h2 className="cyber-font text-gradient" style={{ marginBottom: '1rem' }}>MÓDULO 1: ENCAPSULAMENTO</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
          Clique no pacote para decodificar suas camadas (Efeito Matryoshka).
        </p>

        <div 
          onClick={() => setIsOpen(true)}
          style={{
            width: '200px', height: '200px',
            margin: '0 auto',
            background: isOpen ? 'transparent' : 'rgba(0, 243, 255, 0.1)',
            border: isOpen ? '2px dashed rgba(0, 243, 255, 0.3)' : '2px solid var(--cyan-neon)',
            borderRadius: '12px',
            display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center',
            cursor: isOpen ? 'default' : 'pointer',
            transition: 'all 0.5s ease',
            position: 'relative',
            transformStyle: 'preserve-3d',
            perspective: '1000px'
          }}
          className={!isOpen ? "animate-float animate-glow" : ""}
        >
          {!isOpen ? (
            <>
              <Box size={64} color="var(--cyan-neon)" style={{ marginBottom: '1rem' }} />
              <span className="cyber-font">PACOTE CAPTURADO</span>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
                {packetData?.totalSize} Bytes
              </span>
            </>
          ) : (
            <span style={{ color: 'var(--cyan-neon)', opacity: 0.5 }}>DADOS EXTRAÍDOS</span>
          )}
        </div>

        {isOpen && (
          <button 
            className="cyber-btn" 
            style={{ marginTop: '2rem', display: 'inline-flex', alignItems: 'center', gap: '8px' }}
            onClick={loadPacket}
          >
            <RefreshCw size={16} /> Capturar Novo Pacote
          </button>
        )}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <LayerCard 
          layerName="Camada 4: Aplicação" 
          data={packetData.layers.application} 
          color="var(--layer-app)" 
          index={0} isOpen={isOpen} 
        />
        <LayerCard 
          layerName="Camada 3: Transporte" 
          data={packetData.layers.transport} 
          color="var(--layer-transport)" 
          index={1} isOpen={isOpen} 
        />
        <LayerCard 
          layerName="Camada 2: Rede" 
          data={packetData.layers.network} 
          color="var(--layer-network)" 
          index={2} isOpen={isOpen} 
        />
        <LayerCard 
          layerName="Camada 1: Enlace" 
          data={packetData.layers.dataLink} 
          color="var(--layer-link)" 
          index={3} isOpen={isOpen} 
        />
      </div>
    </div>
  );
};

export default PacketViewer;
