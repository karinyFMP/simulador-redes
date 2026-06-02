import React, { useState } from 'react';
import Navbar from './components/Navbar';
import PacketViewer from './components/Module1_Encapsulation/PacketViewer';
import FragmentSimulator from './components/Module2_Fragmentation/FragmentSimulator';
import IPComparison from './components/Module3_IPv6/IPComparison';

function App() {
  const [activeTab, setActiveTab] = useState('module1');

  return (
    <div className="app-container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main style={{ flex: 1, padding: '2rem', display: 'flex', flexDirection: 'column' }}>
        {activeTab === 'module1' && <PacketViewer />}
        {activeTab === 'module2' && <FragmentSimulator />}
        {activeTab === 'module3' && <IPComparison />}
      </main>

      <footer style={{ 
        textAlign: 'center', padding: '1rem', 
        borderTop: '1px solid rgba(255,255,255,0.05)',
        color: 'var(--text-secondary)',
        fontSize: '0.8rem'
      }}>
        NET_SIM_V1 // Simulador Educacional // Desenvolvido para ensino de redes
      </footer>
    </div>
  );
}

export default App;
