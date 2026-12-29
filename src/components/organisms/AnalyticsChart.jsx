import Chart from "react-apexcharts";

// 1. We define the data and categories for each period (Definimos los datos y categorías para cada período)
const getChartData = (period) => {
  switch (period) {
    case "30days":
      return {
        categories: Array.from({ length: 30 }, (_, i) => `${i + 1}`),
        data: [
          7200, 8100, 9400, 11200, 12500, 11800, 9600, 8400, 7900, 6500, 5800,
          5200, 4100, 3900, 4300, 4800, 6200, 7400, 8900, 12400, 16800, 18500,
          16200, 13100, 9800, 6200, 4800, 7600, 10500, 8200,
        ],
        max: 20000,
      };
    case "7days":
      return {
        categories: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        data: [6400, 9800, 14200, 12800, 16900, 18500, 11400],
        max: 20000,
      };
    case "24hours":
      return {
        categories: [
          "00:00",
          "01:00",
          "02:00",
          "03:00",
          "04:00",
          "05:00",
          "06:00",
          "07:00",
          "08:00",
          "09:00",
          "10:00",
          "11:00",
          "12:00",
          "13:00",
          "14:00",
          "15:00",
          "16:00",
          "17:00",
          "18:00",
          "19:00",
          "20:00",
          "21:00",
          "22:00",
          "23:00",
        ],
        data: [
          1200, 850, 600, 950, 2400, 5800, 8900, 12400, 14800, 16200, 15100,
          13500, 14200, 15800, 17200, 18500, 16400, 14200, 11800, 9400, 7600,
          5400, 3800, 2100,
        ],
        max: 20000,
      };
    case "12months":
    default:
      return {
        categories: [
          "Jan",
          "Feb",
          "Mar",
          "Apr",
          "May",
          "Jun",
          "Jul",
          "Aug",
          "Sep",
          "Oct",
          "Nov",
          "Dec",
        ],
        data: [
          7500, 12000, 8200, 7000, 3800, 4800, 7200, 18500, 12800, 4200, 10800,
          6800,
        ],
        max: 20000,
      };
  }
};

export default function AnalyticsChart({ selectedPeriod, darkMode }) {
  const labelColor = darkMode ? "#98a2b3" : "#344054";
  const gridLineColor = darkMode ? "#1d2939" : "#f2f4f7";
  const currentData = getChartData(selectedPeriod);

  // Configuring ApexCharts chart options (Configuración de las opciones del gráfico de ApexCharts)
  const chartOptions = {
    chart: {
      type: "area",
      height: 310,
      toolbar: {
        show: false,
      },
      zoom: {
        enabled: true,
      },
      fontFamily: "Outfit, sans-serif",
    },
    markers: {
      size: 0,
      colors: ["#FFFFFF"],
      strokeColors: "#465FFF",
      strokeWidth: 2,
      hover: {
        size: 3.5,
        sizeOffset: 0,
      },
    },
    colors: ["#465FFF"],
    dataLabels: {
      enabled: false,
    },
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
    grid: {
      borderColor: gridLineColor,
      strokeDashArray: 0,
      xaxis: {
        lines: { show: false },
      },
      yaxis: {
        lines: { show: true },
      },
    },
    xaxis: {
      categories: currentData.categories,
      crosshairs: {
        show: true,
        width: 1,
        position: "back",
        opacity: 1,
        stroke: {
          color: darkMode ? "#344054" : "#B8CCFF",
          width: 2,
          dashArray: 0,
        },
        fill: {
          type: "solid",
          color: darkMode ? "#344054" : "#B8CCFF",
          opacity: 0.12,
        },
      },
      labels: {
        style: {
          colors: labelColor,
          fontSize: "12px",
          fontFamily: "Outfit, sans-serif",
        },
      },
      axisBorder: { show: false },
      axisTicks: { show: false },
    },
    yaxis: {
      min: 0,
      max: currentData.max,
      tickAmount: 5,
      labels: {
        style: {
          colors: labelColor,
          fontSize: "11px",
          fontFamily: "Outfit, sans-serif",
        },
        formatter: (value) => (value === 0 ? "0" : `${value / 1000}K`),
      },
    },
    tooltip: {
      enabled: true,
      theme: "light",
      shared: false,
      intersect: false,
      followCursor: false,

      marker: {
        show: false,
      },

      custom: function ({ series, seriesIndex, dataPointIndex, w }) {
        const value = series[seriesIndex][dataPointIndex];

        const label =
          w.globals.categoryLabels[dataPointIndex] ||
          w.globals.labels[dataPointIndex];

        const totalPoints = w.globals.labels.length;

        const isTooltipLeft = dataPointIndex >= totalPoints / 2;

        const arrowClass = isTooltipLeft ? "arrow-right" : "arrow-left";

        const tooltipBackground = darkMode ? "#101828" : "#FFFFFF";

        const titleColor = darkMode ? "#98A2B3" : "#667085";

        const textColor = darkMode ? "#F9FAFB" : "#344054";

        const shadow = darkMode
          ? "0 4px 12px rgba(0, 0, 0, 0.25)"
          : "0 2px 5px rgba(16, 24, 40, 0.08), 0 0 0 1px rgba(16, 24, 40, 0.08)";

        return `
      <div
        class="analytics-tooltip-card ${arrowClass}"
        style="
          position: relative;
          box-sizing: border-box;
          width: 155.6px;
          min-width: 155.6px;
          padding: 12px;
          border-radius: 11px;
          background: ${tooltipBackground};
          box-shadow: ${shadow};
          font-family: Outfit, sans-serif;
        "
      >
        <p
          style="
            margin: 0;
            font-size: 11px;
            line-height: 16px;
            font-weight: 400;
            color: ${titleColor};
          "
        >
          ${label}
        </p>

        <div
          style="
            display: flex;
            align-items: center;
            gap: 4px;
            margin-top: 4px;
            white-space: nowrap;
          "
        >
          <span
            style="
              width: 8px;
              height: 8px;
              min-width: 8px;
              border-radius: 50%;
              background: ${w.globals.colors[seriesIndex]};
            "
          ></span>

          <span
            style="
              font-size: 13px;
              font-weight: 400;
              color: ${textColor};
            "
          >
            ${w.globals.seriesNames[seriesIndex]}
          </span>

          <span
            style="
              font-size: 12px;
              color: ${titleColor};
            "
          >
            :
          </span>

          <span
            style="
              font-size: 13px;
              font-weight: 500;
              color: ${textColor};
            "
          >
            ${value.toLocaleString("en-US")}
          </span>
        </div>
      </div>
    `;
      },
    },
  };

  const chartSeries = [
    {
      name: "Visitors",
      data: currentData.data,
    },
  ];

  return (
    <div className="min-w-[160px] xl:min-w-full">
      <div
        id="analyticsChart"
        className="min-h-[325px] min-w-[160px] xl:min-w-full"
      >
        <Chart
          options={chartOptions}
          series={chartSeries}
          type="area"
          height={310}
        />
      </div>
    </div>
  );
}
