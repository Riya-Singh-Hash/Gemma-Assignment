import React from 'react';

const SkillBar = ({ label, score, total = 9 }) => {
    const percentage = (score / total) * 100;

    // Determine color based on score
    let color = 'var(--score-good)';
    if (score >= 8) color = 'var(--score-excellent)';
    if (score < 6) color = 'var(--score-poor)';

    return (
        <div style={{ marginBottom: '1rem' }}>
            <div className="flex justify-between mb-4" style={{ marginBottom: '0.4rem' }}>
                <span className="font-semibold">{label}</span>
                <span className="font-bold" style={{ color: color }}>{score}/{total}</span>
            </div>
            <div style={{
                width: '100%',
                height: '10px',
                backgroundColor: 'var(--bg-body)',
                borderRadius: 'var(--radius-full)',
                overflow: 'hidden'
            }}>
                <div style={{
                    width: `${percentage}%`,
                    height: '100%',
                    backgroundColor: color,
                    borderRadius: 'var(--radius-full)',
                    transition: 'width 1s ease-out'
                }} />
            </div>
        </div>
    );
};

export default function SkillBreakdown({ skills }) {
    return (
        <div className="bg-white p-4 rounded-lg shadow-md h-full" style={{ padding: '2rem' }}>
            <h2 className="text-muted font-semibold mb-4">Skill Breakdown</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {Object.entries(skills).map(([key, value]) => (
                    <SkillBar
                        key={key}
                        label={key.charAt(0).toUpperCase() + key.slice(1)}
                        score={value}
                    />
                ))}
            </div>
        </div>
    );
}
