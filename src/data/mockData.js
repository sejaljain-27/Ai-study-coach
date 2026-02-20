export const mockData = {
    cognitiveProfile: {
        conceptGap: 18,
        timePressure: 64,
        sillyMistakes: 12,
        overconfidence: 42,
        insights: [
            "Stress spike detected at 78 minutes.",
            "Pattern: Accuracy drops during complex Algebra blocks.",
            "High cognitive load detected in final 20% of session."
        ]
    },
    cognitivePressureIndex: {
        value: 6.8,
        status: "High Stress Sensitivity",
        insight: "Performance drops 22% in final 20 minutes under pressure."
    },
    masteryMetrics: [
        { subject: "Calculus", mastery: 85 },
        { subject: "Algebra", mastery: 92 },
        { subject: "Statistics", mastery: 45 },
        { subject: "Geometry", mastery: 30 }
    ],
    rankEngine: {
        baseRank: 12840,
        projectedRank: 8120,
        confidenceInterval: 85,
        growthData: [
            { day: 1, rank: 12840 },
            { day: 2, rank: 12500 },
            { day: 3, rank: 11800 },
            { day: 4, rank: 10500 },
            { day: 5, rank: 9800 },
            { day: 6, rank: 8900 },
            { day: 7, rank: 8120 }
        ]
    },
    strategySimulator: {
        currentAccuracy: 75,
        currentSpeed: 60,
        sillyMistakes: 15
    },
    adaptiveStudyPlan: [
        {
            day: "Monday",
            sessions: [
                { time: "09:00", subject: "Advanced Calculus" },
                { time: "14:00", subject: "Speed Drills" }
            ]
        },
        {
            day: "Tuesday",
            sessions: [
                { time: "10:00", subject: "Physics Simulation" },
                { time: "16:00", subject: "Review Session" }
            ]
        },
        {
            day: "Wednesday",
            sessions: [
                { time: "09:30", subject: "Logic & Reasoning" }
            ]
        },
        {
            day: "Thursday",
            sessions: [
                { time: "11:00", subject: "Chemistry Mastery" }
            ]
        },
        {
            day: "Friday",
            sessions: [
                { time: "14:00", subject: "Full Mock Test" }
            ]
        },
        {
            day: "Saturday",
            sessions: [
                { time: "10:00", subject: "Error Analysis" }
            ]
        },
        {
            day: "Sunday",
            sessions: [
                { time: "12:00", subject: "Strategy Planning" }
            ]
        }
    ],
    gamification: {
        xp: 2450,
        maxXp: 5000,
        level: 12,
        levelTitle: "Cognitive Optimizer",
        streak: 12,
        skills: [
            { name: 'Speed Control', level: 3 },
            { name: 'Accuracy Boost', level: 4 },
            { name: 'Concept Clarity', level: 2 },
            { name: 'Stress Control', level: 1 }
        ],
        badges: [
            { name: "Stress Breaker", icon: "⚡" },
            { name: "Speed Demon", icon: "🚀" },
            { name: "Concept Crusher", icon: "💎" },
            { name: "First Entry", icon: "🎯" }
        ]
    }
};
