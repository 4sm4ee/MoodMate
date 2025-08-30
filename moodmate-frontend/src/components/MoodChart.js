import React from 'react';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend,Filler } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend , Filler);

const MoodChart = ({ moods }) => {
  const moodValues = {
    happy: 3,
    neutral: 2,
    sad: 1,
  };

  const chartData = {
    labels: moods.map(mood => new Date(mood.date).toLocaleDateString('en-US', { month: 'short' })),
    datasets: [
      {
        label: 'Mood Trend',
        data: moods.map(mood => moodValues[mood.mood] || 2),
        borderColor: '#3B82F6',
        backgroundColor: 'rgba(59, 130, 246, 0.2)',
        fill: true,
        tension: 0.4,
        pointRadius: 6,
        pointBackgroundColor: moods.map(mood => {
          switch (mood.mood) {
            case 'happy': return '#10B981';
            case 'neutral': return '#3B82F6';
            case 'sad': return '#EF4444';
            default: return '#3B82F6';
          }
        }),
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      title: { display: false },
    },
    scales: {
      x: {
        title: { display: false },
        ticks: { color: '#4B5563', font: { size: 12 } },
      },
      y: {
        beginAtZero: true,
        max: 3,
        min: 1,
        ticks: {
          callback: value => {
            const moodMap = { 3: '😊', 2: '😐', 1: '😢' };
            return moodMap[value] || '';
          },
          color: '#4B5563',
          font: { size: 16 },
        },
        title: { display: false },
      },
    },
  };

  return (
    <div className="h-48">
      <Line data={chartData} options={chartOptions} />
    </div>
  );
};

export default MoodChart;