import React from 'react';
import { Quote } from 'lucide-react';

export default function FeedbackSection({ score }) {
    let feedback = "";
    let feedbackColor = "var(--text-main)";

    if (score >= 8) {
        feedback = "Excellent performance with strong control. You demonstrated fluency and coherence with very few noticeable errors.";
        feedbackColor = "var(--score-excellent)";
    } else if (score >= 6) {
        feedback = "Good performance with minor inaccuracies. Your speech is generally clear, though there are occasional pauses or grammatical errors.";
        feedbackColor = "var(--score-good)";
    } else {
        feedback = "Needs improvement. Focus on vocabulary expansion and reducing pauses to improve flow.";
        feedbackColor = "var(--score-poor)";
    }

    return (
        <div className="bg-white p-4 rounded-lg shadow-md mt-4" style={{ padding: '2rem', marginTop: '1.5rem' }}>
            <h2 className="text-muted font-semibold mb-4">Instructor Feedback</h2>
            <div className="flex gap-4" style={{ display: 'flex', gap: '1rem', alignItems: 'start' }}>
                <div style={{ color: 'var(--primary)', opacity: 0.5 }}>
                    <Quote size={32} />
                </div>
                <div>
                    <p style={{ fontSize: '1.1rem', lineHeight: 1.6 }}>{feedback}</p>
                </div>
            </div>
        </div>
    );
}
