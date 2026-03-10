import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { Bar } from 'react-chartjs-2';
import { calculateNeed } from '../utils/bankersAlgorithm';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

interface ProcessChartProps {
  allocation: number[][];
  maximum: number[][];
  numProcesses: number;
}

export default function ProcessChart({
  allocation,
  maximum,
  numProcesses
}: ProcessChartProps) {
  const need = calculateNeed(maximum, allocation);

  const totalAllocation = allocation.map(row => row.reduce((a, b) => a + b, 0));
  const totalNeed = need.map(row => row.reduce((a, b) => a + b, 0));
  const totalMaximum = maximum.map(row => row.reduce((a, b) => a + b, 0));

  const data = {
    labels: Array.from({ length: numProcesses }, (_, i) => `Process P${i}`),
    datasets: [
      {
        label: 'Currently Allocated',
        data: totalAllocation,
        backgroundColor: 'rgba(168, 85, 247, 0.8)',
        borderColor: 'rgba(168, 85, 247, 1)',
        borderWidth: 2,
        borderRadius: 8,
      },
      {
        label: 'Still Needed',
        data: totalNeed,
        backgroundColor: 'rgba(249, 115, 22, 0.8)',
        borderColor: 'rgba(249, 115, 22, 1)',
        borderWidth: 2,
        borderRadius: 8,
      },
      {
        label: 'Maximum Demand',
        data: totalMaximum,
        backgroundColor: 'rgba(59, 130, 246, 0.8)',
        borderColor: 'rgba(59, 130, 246, 1)',
        borderWidth: 2,
        borderRadius: 8,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top' as const,
        labels: {
          font: { family: "'Inter', sans-serif", size: 12, weight: '600' as const },
          padding: 15,
          usePointStyle: true,
        },
      },
      title: {
        display: true,
        text: 'Process Resource Usage Analysis',
        font: { family: "'Poppins', sans-serif", size: 16, weight: '700' as const },
        padding: 20,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: { font: { family: "'Inter', sans-serif" } },
      },
      x: {
        ticks: { font: { family: "'Inter', sans-serif" } },
      },
    },
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 fade-in">
      <Bar data={data} options={options} />
    </div>
  );
}
