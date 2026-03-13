import { useEffect, useRef } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { ArrowUp, ArrowDown, ChevronDown } from 'lucide-react';
import type { DiagnosisHistory } from '../types/patient';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

interface BloodPressureChartProps {
  diagnosisHistory: DiagnosisHistory[];
}

export default function BloodPressureChart({ diagnosisHistory }: BloodPressureChartProps) {
  const last6Months = diagnosisHistory.slice(-6);

  const labels = last6Months.map((item) => {
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const monthIndex = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'].indexOf(item.month);
    return `${monthNames[monthIndex]}, ${item.year}`;
  });

  const systolicData = last6Months.map((item) => item.blood_pressure.systolic.value);
  const diastolicData = last6Months.map((item) => item.blood_pressure.diastolic.value);

  const latestReading = last6Months[last6Months.length - 1];

  const data = {
    labels,
    datasets: [
      {
        label: 'Systolic',
        data: systolicData,
        borderColor: '#E66FD2',
        backgroundColor: 'rgba(230, 111, 210, 0.1)',
        pointBackgroundColor: '#E66FD2',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: 6,
        pointHoverRadius: 8,
        tension: 0.4,
        fill: false,
      },
      {
        label: 'Diastolic',
        data: diastolicData,
        borderColor: '#8C6FE6',
        backgroundColor: 'rgba(140, 111, 230, 0.1)',
        pointBackgroundColor: '#8C6FE6',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: 6,
        pointHoverRadius: 8,
        tension: 0.4,
        fill: false,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: '#fff',
        titleColor: '#072635',
        bodyColor: '#072635',
        borderColor: '#E0E0E0',
        borderWidth: 1,
        padding: 12,
        displayColors: true,
        callbacks: {
          label: function(context: any) {
            return `${context.dataset.label}: ${context.parsed.y}`;
          }
        }
      },
    },
    scales: {
      y: {
        min: 60,
        max: 180,
        ticks: {
          stepSize: 20,
          color: '#072635',
          font: {
            size: 12,
          },
        },
        grid: {
          color: '#E8E8E8',
          drawBorder: false,
        },
      },
      x: {
        ticks: {
          color: '#072635',
          font: {
            size: 12,
          },
        },
        grid: {
          display: false,
        },
      },
    },
  };

  return (
    <div className="bg-white rounded-2xl p-5">
      <h2 className="card-title-24pt mb-6">Diagnosis History</h2>

      <div className="bg-[#F4F0FE] rounded-xl p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="inner-card-title-18pt">Blood Pressure</h3>
          <button className="flex items-center gap-2 text-sm">
            <span>Last 6 months</span>
            <ChevronDown size={16} />
          </button>
        </div>

        <div className="flex gap-8 mb-4">
          <div className="h-[200px] flex-1">
            <Line data={data} options={options} />
          </div>

          <div className="flex flex-col justify-center gap-4 min-w-[140px]">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <div className="w-3 h-3 rounded-full bg-[#E66FD2]"></div>
                <span className="body-emphasized-14pt">Systolic</span>
              </div>
              <p className="text-2xl font-bold text-[#072635]">{latestReading?.blood_pressure.systolic.value}</p>
              <div className="flex items-center gap-1 mt-1">
                {latestReading?.blood_pressure.systolic.levels === 'Higher than Average' ? (
                  <ArrowUp size={14} />
                ) : (
                  <ArrowDown size={14} />
                )}
                <span className="text-xs">{latestReading?.blood_pressure.systolic.levels}</span>
              </div>
            </div>

            <div className="border-t border-gray-300 pt-4">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-3 h-3 rounded-full bg-[#8C6FE6]"></div>
                <span className="body-emphasized-14pt">Diastolic</span>
              </div>
              <p className="text-2xl font-bold text-[#072635]">{latestReading?.blood_pressure.diastolic.value}</p>
              <div className="flex items-center gap-1 mt-1">
                {latestReading?.blood_pressure.diastolic.levels === 'Lower than Average' ? (
                  <ArrowDown size={14} />
                ) : (
                  <ArrowUp size={14} />
                )}
                <span className="text-xs">{latestReading?.blood_pressure.diastolic.levels}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
