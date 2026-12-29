import { useEffect, useRef, useState } from "react";
import Chart from "react-apexcharts";

const INITIAL_DATA = [78, 34, 92, 68, 28, 30, 85, 95, 34, 88, 60, 15];

export default function SalesAreaChart({ onDataUpdate }) {
  const [series, setSeries] = useState([
    {
      name: "Sales",
      data: INITIAL_DATA,
    },
  ]);

  const latestValueRef = useRef(INITIAL_DATA[INITIAL_DATA.length - 1]);

  // Interval for updating the chart (Intervalo para actualizar el gráfico)
  useEffect(() => {
    const interval = setInterval(() => {
      const previousValue = latestValueRef.current;

      const nextValue = Math.max(
        20,
        Math.min(125, previousValue + Math.round(Math.random() * 30 - 15)),
      );

      // We store the last value (Guardamos el último valor)
      latestValueRef.current = nextValue;

      // Update chart (Actualizar gráfico)
      setSeries((currentSeries) => [
        {
          ...currentSeries[0],
          data: [...currentSeries[0].data.slice(1), nextValue],
        },
      ]);

      // Send the new value to the parent component (Enviar el nuevo valor al componente padre)
      const calculatedUsers = nextValue * 5;

      onDataUpdate(calculatedUsers);
    }, 2000);

    return () => clearInterval(interval);
  }, [onDataUpdate]);

  const options = {
    chart: {
      type: "area",
      height: 140,
      width: "100%",
      toolbar: {
        show: false,
      },
      sparkline: {
        enabled: true,
      },
      animations: {
        enabled: true,
        easing: "linear",
        speed: 800,
        dynamicAnimation: {
          enabled: true,
          speed: 800,
        },
      },
    },

    colors: ["#465FFF"],

    stroke: {
      curve: "smooth",
      width: 2,
    },

    fill: {
      type: "gradient",
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.55,
        opacityTo: 0,
        stops: [0, 100],
      },
    },

    dataLabels: {
      enabled: false,
    },

    markers: {
      size: 0,
    },

    tooltip: {
      enabled: true,
    },

    grid: {
      show: false,
    },

    xaxis: {
      labels: {
        show: false,
      },
      axisBorder: {
        show: false,
      },
      axisTicks: {
        show: false,
      },
    },

    yaxis: {
      show: false,
      min: 0,
      max: 125,
    },
  };

  return (
    <Chart
      options={options}
      series={series}
      type="area"
      height={155}
      className="h-full"
    />
  );
}
