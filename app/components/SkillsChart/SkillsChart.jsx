"use client";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Doughnut } from "react-chartjs-2";
import { useTheme } from "@/app/context/ThemeContext";
ChartJS.register(ArcElement, Tooltip, Legend);

const skillData = [
  { label: "HTML & CSS", value: 90, color: "#e34c26" },
  { label: "JavaScript", value: 85, color: "#f7df1e" },
  { label: "React / Next.js", value: 80, color: "#61dafb" },
  { label: "Node.js", value: 70, color: "#339933" },
  { label: "Tailwind CSS", value: 85, color: "#06b6d4" },
  { label: "M&E Knowledge", value: 75, color: "#8b5cf6" },
  { label: "Sales", value: 80, color: "#f59e0b" },
];

export default function SkillsChart() {
    const { theme } = useTheme();
  const labelColor = theme === "dark" ? "#ffffff" : "#000000";
  const data = {
    labels: skillData.map((s) => s.label),
    datasets: [
      {
        data: skillData.map((s) => s.value),
        backgroundColor: skillData.map((s) => s.color),
        borderWidth: 2,
        borderColor: "#fff",
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          padding: 16,
          usePointStyle: true,
             color: labelColor,
        },
      },
      tooltip: {
        callbacks: {
          label: (ctx) => `${ctx.label}: ${ctx.parsed}%`,
        },
      },
    },
  };

  return (
    <div className="max-w-md mx-auto">
      <Doughnut data={data} options={options} />
    </div>
  );
}




