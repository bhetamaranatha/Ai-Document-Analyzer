import React from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts';

const data = [
    { subject: 'Density', A: 85, fullMark: 150 },
    { subject: 'Sentiment', A: 65, fullMark: 150 },
    { subject: 'Clarity', A: 90, fullMark: 150 },
    { subject: 'Relevance', A: 75, fullMark: 150 },
    { subject: 'Tone', A: 80, fullMark: 150 },
];

const InsightsChart = () => {
    return (
        <div style={{ width: '100%', height: '240px' }}>
            <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
                    <PolarGrid stroke="#334155" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                    <Radar
                        name="Document Metrics"
                        dataKey="A"
                        stroke="#6366f1"
                        fill="#6366f1"
                        fillOpacity={0.6}
                    />
                </RadarChart>
            </ResponsiveContainer>
        </div>
    );
};

export default InsightsChart;
