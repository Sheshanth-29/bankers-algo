import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

interface ResourceChartProps {
  available: number[];
  allocation: number[][];
  maximum: number[][];
  numResources: number;
}

export default function ResourceChart({
  available,
  allocation,
  maximum,
  numResources
}: ResourceChartProps) {
  const allocated = Array(numResources).fill(0);

  for (let i = 0; i < allocation.length; i++) {
    for (let j = 0; j < numResources; j++) {
      allocated[j] += allocation[i][j];
    }
  }

  const remaining = available.map((a, i) => a - allocated[i]);

  const data = {
    labels: Array.from({ length: numResources }, (_, i) => `Resource ${i}`),
    datasets: [
      {
        label: 'Available',
        data: available,
        backgroundColor: 'rgba(59, 130, 246, 0.8)',
        borderColor: 'rgba(59, 130, 246, 1)',
        borderWidth: 2,
        borderRadius: 8,
      },
      {
        label: 'Allocated',
        data: allocated,
        backgroundColor: 'rgba(139, 92, 246, 0.8)',
        borderColor: 'rgba(139, 92, 246, 1)',
        borderWidth: 2,
        borderRadius: 8,
      },
      {
        label: 'Remaining',
        data: remaining,
        backgroundColor: 'rgba(34, 197, 94, 0.8)',
        borderColor: 'rgba(34, 197, 94, 1)',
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
        text: 'Resource Distribution Analysis',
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
