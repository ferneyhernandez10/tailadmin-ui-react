export function getDashboardChartConfig(darkMode) {
  const labelColor = darkMode ? "#98a2b3" : "#344054";

  const gridLineColor = darkMode ? "#1d2939" : "#f2f4f7";

  const salesOptions = {
    chart: {
      type: "bar",
      height: 180,
      toolbar: { show: false },
      fontFamily: "Outfit, sans-serif",
    },
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: "40%",
        borderRadius: 6,
        borderRadiusApplication: "end",
        dataLabels: {
          position: "top",
        },
      },
    },
    colors: ["#465FFF"],
    states: {
      normal: {
        filter: {
          type: "none",
          value: 0,
        },
      },
      hover: {
        filter: {
          type: "lighten",
          value: 0.15,
        },
      },
    },
    stroke: {
      show: true,
      width: 4,
      colors: ["transparent"],
    },
    fill: {
      opacity: 1,
    },
    grid: {
      borderColor: gridLineColor,
      strokeDashArray: 0,
      xaxis: { lines: { show: false } },
      yaxis: { lines: { show: true } },
    },
    dataLabels: { enabled: false },
    xaxis: {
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
      labels: {
        style: {
          colors: labelColor,
          fontSize: "11px",
          fontFamily: "Outfit, sans-serif",
        },
      },
      min: 0,
      max: 400,
      tickAmount: 4,
    },
    tooltip: {
      theme: darkMode ? "dark" : "light",
      y: { formatter: (val) => `${val}` },
    },
  };

  const salesSeries = [
    {
      name: "Sales",
      data: [168, 385, 201, 298, 187, 195, 291, 110, 215, 390, 280, 112],
    },
  ];

  // Configuration based exactly on the parameters of the original SVG (Configuración basada exactamente en los parámetros del SVG original)
  const radialOptions = {
    chart: {
      id: "chartTwo",
      type: "radialBar",
      height: 330,
      fontFamily: "Outfit, sans-serif",
      sparkline: {
        enabled: true,
      },
    },
    plotOptions: {
      radialBar: {
        startAngle: -90,
        endAngle: 90,
        hollow: {
          margin: 0,
          size: "79%",
          background: "transparent",
          image: undefined,
          dropShadow: {
            enabled: false,
          },
        },
        track: {
          background: "rgba(228, 231, 236, 0.85)",
          strokeWidth: "100%",
          margin: 5,
          dropShadow: {
            enabled: false,
          },
        },
        dataLabels: {
          name: {
            show: false,
          },
          value: {
            offsetY: -35,
            fontSize: "36px",
            fontFamily: "Outfit, sans-serif",
            fontWeight: "600",
            color: "#1D2939",
            formatter: function (val) {
              return val + "%";
            },
          },
        },
      },
    },
    fill: {
      type: "solid",
      colors: ["rgba(70, 95, 255, 0.85)"],
      opacity: 0.85,
    },
    stroke: {
      lineCap: "round",
      width: 11,
      colors: ["rgba(70, 95, 255, 0.85)"],
    },
    labels: ["Progress"],
  };

  const radialSeries = [75.55];

  const textColor = darkMode ? "#98a2b3" : "#344054";
  const gridBorderColor = darkMode ? "#1d2939" : "#f2f4f7";

  const areaSeries = [
    {
      name: "Sales",
      data: [180, 190, 170, 160, 175, 165, 170, 205, 230, 210, 240, 235],
    },
    {
      name: "Revenue",
      data: [40, 30, 50, 40, 55, 40, 75, 100, 110, 120, 150, 140],
    },
  ];

  // Configuring chart options (Configuración de las opciones del gráfico)
  const areaOptions = {
    chart: {
      type: "area",
      height: 310,
      fontFamily: "Outfit, sans-serif",
      toolbar: {
        show: false,
      },
      zoom: {
        enabled: true,
      },
    },
    dataLabels: {
      enabled: false,
    },
    stroke: {
      curve: "straight",
      width: 2,
    },
    xaxis: {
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
      labels: {
        style: {
          colors: textColor,
          fontSize: "12px",
          fontFamily: "Outfit, sans-serif",
          fontWeight: 400,
        },
      },
      axisBorder: {
        show: false,
      },
      axisTicks: {
        show: false,
      },
    },
    yaxis: {
      min: 0,
      max: 250,
      tickAmount: 5,
      labels: {
        style: {
          colors: textColor,
          fontSize: "11px",
          fontFamily: "Outfit, sans-serif",
          fontWeight: 400,
        },
      },
    },
    colors: ["#465FFF", "#9CB9FF"],
    fill: {
      type: "gradient",
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.55,
        opacityTo: 0,
        stops: [0, 100],
        colorStops: [
          [
            { offset: 0, color: "rgba(70, 95, 255, 0.55)", opacity: 0.55 },
            { offset: 100, color: "rgba(163, 175, 255, 0)", opacity: 0 },
          ],
          [
            { offset: 0, color: "rgba(156, 185, 255, 0.55)", opacity: 0.55 },
            { offset: 100, color: "rgba(206, 220, 255, 0)", opacity: 0 },
          ],
        ],
      },
    },
    grid: {
      borderColor: gridBorderColor,
      strokeDashArray: 0,
      xaxis: {
        lines: {
          show: false,
        },
      },
      yaxis: {
        lines: {
          show: true,
        },
      },
      padding: {
        top: 0,
        right: 0,
        bottom: 0,
        left: 10,
      },
    },
    legend: {
      show: false,
    },
    tooltip: {
      shared: true,
      intersect: false,
      theme: "light",
      style: {
        fontFamily: "Outfit, sans-serif",
        fontSize: "12px",
      },
    },
  };

  // Define the colors of the axis labels based on the mode (Definir los colores de las etiquetas de los ejes según el modo)
  const axisTextColor = darkMode ? "#98A2B3" : "#364153";
  const gridColor = darkMode ? "#1F2937" : "#F3F4F6";

  // ApexCharts Configuration (Configuración de ApexCharts)
  const options = {
    chart: {
      type: "bar",
      height: 240,
      stacked: true,
      toolbar: { show: false },
      fontFamily: "Outfit, sans-serif",
    },
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: "39%",
        borderRadius: 6,
        borderRadiusApplication: "end",
      },
    },
    dataLabels: { enabled: false },
    stroke: {
      show: false,
      width: 0,
      colors: ["transparent"],
    },
    xaxis: {
      categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"],
      axisBorder: { show: false },
      axisTicks: { show: false },
      labels: {
        style: { colors: axisTextColor, fontSize: "12px" },
      },
    },
    yaxis: {
      min: 0,
      max: 120,
      tickAmount: 4,
      labels: {
        style: { colors: axisTextColor, fontSize: "12px" },
      },
    },
    grid: {
      borderColor: gridColor,
      strokeDashArray: 0,
      xaxis: { lines: { show: false } },
    },
    colors: ["#7CD4FD", "#BDB4FE", "#7592FF"],
    fill: { opacity: 1 },
    legend: { show: false },
    tooltip: {
      theme: "light",
      y: {
        formatter: (val) => `${val}`,
      },
    },
  };

  const series = [
    {
      name: "Referral",
      data: [28, 35, 18, 68, 24, 28, 28],
    },
    {
      name: "Organic",
      data: [28, 30, 34, 15, 25, 28, 28],
    },
    {
      name: "Direct",
      data: [48, 30, 62, 22, 36, 48, 48],
    },
  ];

  return {
    salesOptions,
    salesSeries,

    radialOptions,
    radialSeries,

    areaOptions,
    areaSeries,

    options,
    series,
  };
}
