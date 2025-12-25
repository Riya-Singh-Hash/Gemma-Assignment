import React from 'react';

export default function ScoreAnalysis({ skills }) {
    const getAnalysisText = (skill, score) => {
        if (score >= 8.5) return "Exceptional command of the language with virtually no errors.";
        if (score >= 7.5) return "Strong proficiency. Uses complex structures effectively with minor slips.";
        if (score >= 6.5) return "Good control. Frequent errors do not impede communication significantly.";
        if (score >= 5.5) return "Reasonable ability. Errors are noticeable but meaning is usually clear.";
        return "Limited proficiency. Frequent errors may cause confusion.";
    };

    return (
        <div className="bg-white p-4 rounded-lg shadow-md mt-4" style={{ padding: '2rem', marginTop: '1.5rem' }}>
            <h2 className="text-muted font-semibold mb-4">Score Analysis</h2>
            <div className="grid gap-3" style={{ display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))' }}>
                {Object.entries(skills).map(([skill, score]) => (
                    <div key={skill} className="p-3 rounded bg-gray-50 border border-gray-100" style={{ backgroundColor: '#f9fafb', border: '1px solid #f3f4f6', padding: '1rem', borderRadius: '0.5rem' }}>
                        <div className="flex justify-between items-center mb-1" style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                            <span className="font-medium capitalize" style={{ color: '#4b5563', fontWeight: 600, textTransform: 'capitalize' }}>{skill}</span>
                            <span className="font-bold" style={{ color: 'var(--primary)', fontWeight: 700 }}>{score}/9</span>
                        </div>
                        <p className="text-sm text-gray-600" style={{ fontSize: '0.9rem', color: '#6b7280', margin: 0, lineHeight: 1.5 }}>
                            {getAnalysisText(skill, score)}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}
