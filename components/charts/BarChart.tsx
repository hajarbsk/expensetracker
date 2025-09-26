"use client";

import { Bar } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

interface BarChartProps {
  data: {
    year: string;
    value: number;
  }[];
}

export default function BarChart({ data }: BarChartProps) {
  const chartData = {
    labels: data.map(item => item.year),
    datasets: [
      {
        label: "Dépenses (MAD)",
        data: data.map(item => item.value),
        backgroundColor: "rgba(59, 130, 246, 0.7)",
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "top" as const,
      },
      title: {
        display: true,
        text: "Évolution des dépenses",
      },
    },
  };

  return <Bar options={options} data={chartData} />;
}