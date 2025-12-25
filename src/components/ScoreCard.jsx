import React from 'react';

export default function ScoreCard({ score, total = 9 }) {
    const percentage = (score / total) * 100;

    return (
        <div className="bg-white p-4 rounded-lg shadow-md flex flex-col items-center justify-center text-center h-full" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>

            <h2 className="text-muted font-semibold mb-6 text-center">Overall Score</h2>

            <div style={{
                position: 'relative',
                width: '120px',
                height: '120px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1.5rem'
            }}>
                {/* Simple SVG Circle implementation for progress ring */}
                <svg width="120" height="120" viewBox="0 0 120 120">
                    <circle
                        cx="60"
                        cy="60"
                        r="54"
                        fill="none"
                        stroke="var(--bg-body)"
                        strokeWidth="8"
                    />
                    <circle
                        cx="60"
                        cy="60"
                        r="54"
                        fill="none"
                        stroke="url(#gradient)"
                        strokeWidth="8"
                        strokeDasharray="339.292"
                        strokeDashoffset={339.292 - (339.292 * percentage) / 100}
                        strokeLinecap="round"
                        transform="rotate(-90 60 60)"
                        style={{ transition: 'stroke-dashoffset 1s ease-out' }}
                    />
                    <defs>
                        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="var(--primary)" />
                            <stop offset="100%" stopColor="var(--secondary)" />
                        </linearGradient>
                    </defs>
                </svg>

                <div style={{ position: 'absolute' }}>
                    <span style={{ fontSize: '2.5rem', fontWeight: '800', display: 'block', lineHeight: 1 }}>{score}</span>
                    <span style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>/ {total}</span>
                </div>
            </div>

            <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>
                Your speaking proficiency is <strong style={{ color: 'var(--primary)', display: 'block', fontSize: '1.1rem', marginTop: '0.25rem' }}>Advanced</strong>
            </p>
        </div>
    );
}
