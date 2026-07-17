"use client";
import { Chart as ChartJS, LineElement, PointElement, CategoryScale, LinearScale, Tooltip, Filler } from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(LineElement, PointElement, CategoryScale, LinearScale, Tooltip, Filler);

const roles = [
  { label: "Frontend Web Developer", start: 2024, end: 2026, color: "#61dafb", fill: "rgba(97, 218, 251, 0.15)" },
  { label: "Sale & Marketing Staff", start: 2020, end: 2024, color: "#f59e0b", fill: "rgba(245, 158, 11, 0.15)" },
  { label: "Store-Man", start: 2017, end: 2020, color: "#8b5cf6", fill: "rgba(139, 92, 246, 0.15)" },
];

const years = Array.from({ length: 2026 - 2017 + 1 }, (_, i) => (2017 + i).toString());

export default function ExperienceChart() {
  const data = {
    labels: years,
    datasets: roles.map((r) => ({
      label: r.label,
      data: years.map((y) => (parseInt(y) >= r.start && parseInt(y) <= r.end ? 1 : 0)),
      borderColor: r.color,
      backgroundColor: r.fill,
      pointBackgroundColor: r.color,
      pointRadius: 4,
      pointHoverRadius: 7,
      borderWidth: 2,
      tension: 0,
      fill: true,
    })),
  };

  const options = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      tooltip: {
        callbacks: {
          label: (ctx) => {
            const v = ctx.parsed.y;
            return v === 1 ? `${ctx.dataset.label}: Active` : `${ctx.dataset.label}: -`;
          },
        },
      },
      legend: {
        position: "bottom",
        labels: {
          usePointStyle: true,
          padding: 20,
          color: "#000000",
        },
      },
    },
    scales: {
      x: {
        title: { display: true, text: "Year", color: "#00000" },
        ticks: { color: "black" },
        grid: { color: "rgba(0,0,0,0.06)" },
      },
      y: {
        min: 0,
        max: 1.2,
        ticks: {
          stepSize: 1,
          callback: (v) => (v === 1 ? "Active" : ""),
          color: "#00000",
        },
        grid: { color: "rgba(0,0,0,0.06)" },
      },
    },
  };

  return (
    <div className="max-w-2xl mx-auto bg-white p-5 rounded-2xl shadow-2xl">
      <Line data={data} options={options} />
    </div>
  );
}
