import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AiDiagnosticTool from './components/AiDiagnosticTool';
import SupportedCrops from './components/SupportedCrops';
import './index.css';

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <main>
        <Hero />
        <AiDiagnosticTool />
        <SupportedCrops />
      </main>
      
      <footer style={{
        padding: '40px 20px',
        textAlign: 'center',
        background: 'var(--bg-darker)',
        borderTop: '1px solid rgba(255,255,255,0.05)',
        color: 'var(--text-muted)'
      }}>
        <div style={{ marginBottom: '16px', fontSize: '1.2rem', fontWeight: 'bold' }}>
          <span style={{ color: 'var(--agri-green)' }}>🌱</span> AgriSmart.AI
        </div>
        <p>© 2026 AgriSmart AI. Empowering agriculture globally.</p>
      </footer>
    </div>
  );
}

export default App;
