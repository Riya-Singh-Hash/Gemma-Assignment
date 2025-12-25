import React from 'react';
import {
    Chart as ChartJS,
    RadialLinearScale,
    PointElement,
    LineElement,
    Filler,
    Tooltip,
    Legend,
} from 'chart.js';
import { Radar } from 'react-chartjs-2';

ChartJS.register(
    RadialLinearScale,
    PointElement,
    LineElement,
    Filler,
    Tooltip,
    Legend
);

export default function ScoreChart({ skills }) {
    const data = {
        labels: Object.keys(skills).map(key => key.charAt(0).toUpperCase() + key.slice(1)),
        datasets: [
            {
                label: 'Skill Proficiency',
                data: Object.values(skills),
                backgroundColor: 'rgba(79, 70, 229, 0.2)',
                borderColor: 'rgba(79, 70, 229, 1)',
                borderWidth: 2,
                pointBackgroundColor: 'rgba(79, 70, 229, 1)',
                pointBorderColor: '#fff',
                pointHoverBackgroundColor: '#fff',
                pointHoverBorderColor: 'rgba(79, 70, 229, 1)',
            },
        ],
    };

    const options = {
        scales: {
            r: {
                angleLines: {
                    display: true,
                    color: 'rgba(0, 0, 0, 0.1)'
                },
                suggestedMin: 0,
                suggestedMax: 9,
                ticks: {
                    stepSize: 2,
                    backdropColor: 'transparent'
                },
                grid: {
                    color: 'rgba(0, 0, 0, 0.05)'
                }
            },
        },
        plugins: {
            legend: {
                display: false
            }
        },
        layout: {
            padding: 10
        },
        maintainAspectRatio: false
    };

    return (
        <div className="bg-white p-4 rounded-lg shadow-md h-full flex flex-col" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <h2 className="text-muted font-semibold mb-4" style={{ alignSelf: 'flex-start', width: '100%' }}>Performance Chart</h2>
            <div style={{ position: 'relative', height: '350px', width: '100%', display: 'flex', justifyContent: 'center' }}>
                <Radar data={data} options={options} />
            </div>
        </div>
    );
}
