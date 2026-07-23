"use client";
import { Chart as ChartJS, LineElement, PointElement, CategoryScale, LinearScale, Tooltip, Filler } from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(LineElement, PointElement, CategoryScale, LinearScale, Tooltip, Filler);

const roles = [
    { label: "Store-Man", start: 2017, end: 2020, color: "#8b5cf6", fill: "rgba(139, 92, 246, 0.15)" },
      { label: "Sale & Marketing Staff", start: 2020, end: 2024, color: "#f59e0b", fill: "rgba(245, 158, 11, 0.15)" },
  { label: "Frontend Web Developer", start: 2024, end: 2026, color: "#61dafb", fill: "rgba(97, 218, 251, 0.15)" },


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
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: "bottom",
      labels: {
        boxWidth: 10,
        padding: 8,
        font: {
          size: 10,
        },
      },
    },
  },
  scales: {
    x: {
      ticks: {
        autoSkip: true,
        maxTicksLimit: 5,
      },
    },
  },
};
  return (
    // <div className="max-w-2xl mx-auto bg-white p-5 rounded-2xl shadow-2xl">
    <div
className="
bg-white
rounded-2xl
shadow-2xl
p-5

h-[220px]
sm:h-[560px]
md:h-[320px]
lg:h-[400px]
"
>
      <Line data={data} options={options} />
    </div>
  );
}
