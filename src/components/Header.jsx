import React from 'react';
import { Layers } from 'lucide-react';

export default function Header() {
  return (
    <header style={{
      backgroundColor: 'var(--bg-card)',
      borderBottom: '1px solid var(--border)',
      padding: '1rem 0',
      position: 'sticky',
      top: 0,
      zIndex: 10
    }}>
      <div className="container flex items-center justify-between">
        <div className="flex items-center gap-2" style={{ gap: '0.75rem' }}>
          <div style={{
            background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
            padding: '8px',
            borderRadius: 'var(--radius-sm)',
            color: 'white',
            display: 'flex'
          }}>
            <Layers size={24} />
          </div>
          <h1 className="font-bold" style={{ fontSize: '1.25rem' }}>SpeakSmart</h1>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
           <span className="text-muted" style={{ fontSize: '0.9rem' }}>Student Report</span>
           <div style={{
             width: '32px',
             height: '32px',
             borderRadius: '50%',
             backgroundColor: 'var(--primary)',
             color: 'white',
             display: 'flex',
             alignItems: 'center',
             justifyContent: 'center',
             fontSize: '0.8rem',
             fontWeight: 'bold'
           }}>
             R
           </div>
        </div>
      </div>
    </header>
  );
}
