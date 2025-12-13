import React, { useRef } from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, PointElement, LineElement, Title } from 'chart.js';
import { Doughnut, Line } from 'react-chartjs-2';
import { motion } from 'framer-motion';
import { Activity, Trophy, Apple, AlertCircle, ArrowUp, ArrowDown } from 'lucide-react';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, PointElement, LineElement, Title);

const HealthGauge = ({ score }) => {
    const data = {
        labels: ['Health Score', 'Gap'],
        datasets: [
            {
                data: [score, 100 - score],
                backgroundColor: [
                    score > 80 ? '#00ff88' : score > 50 ? '#ffaa00' : '#ff4444',
                    'rgba(255, 255, 255, 0.1)',
                ],
                borderWidth: 0,
                cutout: '80%',
                circumference: 180,
                rotation: 270,
            },
        ],
    };

    const options = {
        responsive: true,
        plugins: { legend: { display: false }, tooltip: { enabled: false } },
    };

    return (
        <div className="relative w-48 h-24 mx-auto flex justify-center">
            <Doughnut data={data} options={options} />
            <div className="absolute top-10 text-center">
                <span className="text-3xl font-bold text-gray-800">{score}</span>
                <p className="text-xs text-gray-500">/ 100</p>
            </div>
        </div>
    );
};

const SmartReport = ({ scanResults }) => {
    // Dynamic Logic
    const baseScore = 85;
    const scoreDeduction = scanResults ? scanResults.length * 10 : 0;
    const healthScore = Math.max(20, baseScore - scoreDeduction);

    const defaultTips = [
        { icon: Apple, text: "Eat more leafy greens to boost iron.", color: "text-green-600", bg: "bg-green-100" },
        { icon: Activity, text: "Great job on your daily steps!", color: "text-blue-600", bg: "bg-blue-100" },
        { icon: AlertCircle, text: "Vitamin D levels are slightly low.", color: "text-orange-600", bg: "bg-orange-100" },
    ];

    const generateTips = () => {
        if (!scanResults || scanResults.length === 0) return defaultTips;
        return scanResults.map(symptom => {
            if (symptom.includes("Headache")) return { icon: AlertCircle, text: "Hydrate well and reduce screen time.", color: "text-red-500", bg: "bg-red-100" };
            if (symptom.includes("Chest")) return { icon: Activity, text: "Monitor cardio levels precisely.", color: "text-purple-500", bg: "bg-purple-100" };
            if (symptom.includes("Stomach")) return { icon: Apple, text: "Avoid spicy foods and increase fiber.", color: "text-yellow-600", bg: "bg-yellow-100" };
            return { icon: AlertCircle, text: `Consult specialist for ${symptom}.`, color: "text-blue-500", bg: "bg-blue-100" };
        });
    }

    const healthTips = generateTips();

    const trendData = {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [
            {
                label: 'Hemoglobin (g/dL)',
                data: [12.5, 12.8, 13.1, 13.0, 13.4, 13.5],
                borderColor: '#1c7856',
                backgroundColor: 'rgba(28, 120, 86, 0.1)',
                fill: true,
                tension: 0.4,
            },
        ],
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Health Score Card */}
            <motion.div
                layout
                whileHover={{ y: -5 }}
                className="glass-panel p-6 rounded-2xl relative overflow-hidden"
            >
                <div className="flex justify-between items-start mb-4">
                    <div>
                        <h3 className="font-bold text-lg text-gray-800">
                            {scanResults ? "Analysis Results" : "Your Health Score"}
                        </h3>
                        <p className="text-sm text-gray-500">
                            {scanResults ? "Based on recent scan" : "AI-computed wellness index"}
                        </p>
                    </div>
                    <div className={`p-2 rounded-full ${scanResults ? "bg-red-100 text-red-600" : "bg-yellow-100 text-yellow-600"}`}>
                        <Trophy size={20} />
                    </div>
                </div>

                <HealthGauge score={healthScore} />

                <div className="mt-4 text-center">
                    {scanResults ? (
                        <p className="text-red-500 font-semibold flex items-center justify-center gap-1">
                            <ArrowDown size={16} /> Symptoms detected
                        </p>
                    ) : (
                        <p className="text-green-600 font-semibold flex items-center justify-center gap-1">
                            <ArrowUp size={16} /> Top 15% of healthy users
                        </p>
                    )}
                </div>
            </motion.div>

            {/* Smart Trends Card */}
            <motion.div
                whileHover={{ y: -5 }}
                className="glass-panel p-6 rounded-2xl"
            >
                <h3 className="font-bold text-lg text-gray-800 mb-4">Hemoglobin Trend</h3>
                <div className="h-40">
                    <Line
                        data={trendData}
                        options={{
                            maintainAspectRatio: false,
                            plugins: { legend: { display: false } },
                            scales: { y: { display: false }, x: { grid: { display: false } } }
                        }}
                    />
                </div>
            </motion.div>

            {/* AI Health Insights */}
            <div className="md:col-span-2 glass-panel p-6 rounded-2xl">
                <h3 className="font-bold text-lg text-gray-800 mb-4 flex items-center gap-2">
                    <SparklesIcon /> {scanResults ? "Recommended Actions" : "AI Health Insights"}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {healthTips.map((tip, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className={`p-4 rounded-xl flex items-center gap-3 ${tip.bg}`}
                        >
                            <tip.icon className={tip.color} size={24} />
                            <p className="text-sm text-gray-700 font-medium">{tip.text}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

const SparklesIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-purple-500"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" /></svg>
);

export default SmartReport;
