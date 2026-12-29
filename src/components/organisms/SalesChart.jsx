import Chart from "react-apexcharts";

const SalesChart = ({ darkMode }) => {
  const labelColor = darkMode ? "#98a2b3" : "#344054";

  const gridLineColor = darkMode ? "#1d2939" : "#f2f4f7";

  // Configuration of the series and data extracted from your SVG (Configuración de las series y datos extraídos de tu SVG)
  const monthlyBarSeries = [
    {
      name: "Sales",
      data: [
        168, 385, 201, 298, 187, 195, 291, 110, 215, 390, 280, 112, 123, 212,
        270, 190, 310, 115, 90, 380, 112, 223, 292, 170, 290, 110, 115, 290,
        380, 312,
      ],
    },
  ];

  // Chart option configuration adapted for ApexCharts (Configuración de opciones del gráfico adaptadas a ApexCharts)
  const monthlyBarOptions = {
    chart: {
      type: "bar",
      height: 350,
      toolbar: {
        show: false,
      },
      fontFamily: "Outfit, sans-serif",
    },
    colors: ["#465FFF"],
    fill: {
      type: "solid",
      opacity: 1,
    },
    plotOptions: {
      bar: {
        columnWidth: "45%",
        borderRadius: 5,
        borderRadiusApplication: "end",
      },
    },
    dataLabels: {
      enabled: false,
    },
    stroke: {
      show: true,
      width: 4,
      colors: ["transparent"],
      lineCap: "square",
      dashArray: 0,
    },
    xaxis: {
      categories: [
        "1",
        "2",
        "3",
        "4",
        "5",
        "6",
        "7",
        "8",
        "9",
        "10",
        "11",
        "12",
        "13",
        "14",
        "15",
        "16",
        "17",
        "18",
        "19",
        "20",
        "21",
        "22",
        "23",
        "24",
        "25",
        "26",
        "27",
        "28",
        "29",
        "30",
      ],
      axisBorder: {
        show: false,
      },
      axisTicks: {
        show: false,
      },
      labels: {
        style: {
          colors: labelColor,
          fontSize: "12px",
        },
      },
    },
    yaxis: {
      min: 0,
      max: 400,
      tickAmount: 4,
      labels: {
        style: {
          colors: labelColor,
          fontSize: "11px",
        },
      },
    },
    grid: {
      borderColor: gridLineColor,
      strokeDashArray: 0,
    },
    tooltip: {
      theme: "light",
      y: {
        formatter: (val) => `${val}`,
      },
    },
  };

  return (
    <div className="apexcharts-canvas apexchartsdxvxr4wd apexcharts-theme-light h-[350px] w-[1292px]">
      <Chart
        options={monthlyBarOptions}
        series={monthlyBarSeries}
        type="bar"
        height={350}
      />
    </div>
  );
};

export default SalesChart;
