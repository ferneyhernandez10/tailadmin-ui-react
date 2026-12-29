import { useEffect, useState } from "react";
import Chart from "react-apexcharts";

const LABELS = ["Desktop", "Mobile", "Tablet"];
const SERIES = [45, 65, 25];
const TOTAL_SUM = SERIES.reduce((acc, value) => acc + value, 0);

export default function SessionsChart() {
  // Detect Tailwind CSS dark mode (Detecta el modo oscuro de Tailwind CSS)
  const [isDark, setIsDark] = useState(() =>
    document.documentElement.classList.contains("dark"),
  );

  // Detects changes to the 'dark' class in the document (Detecta cambios en la clase dark del documento)
  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsDark(document.documentElement.classList.contains("dark"));
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, []);

  // Key information from the graph (Información central de la gráfica)
  const [centerInfo, setCenterInfo] = useState({
    label: "Total",
    value: TOTAL_SUM.toString(),
  });

  // Checks whether a portion has been selected via a click (Controla si existe una porción seleccionada mediante clic)
  const [selectedIndex, setSelectedIndex] = useState(null);

  // Restore general information (Restaura la información general)
  const resetCenterInfo = () => {
    setSelectedIndex(null);

    setCenterInfo({
      label: "Total",
      value: TOTAL_SUM.toString(),
    });
  };

  // Update the core information (Actualiza la información central)
  const updateCenterInfo = (index, label = LABELS[index]) => {
    setCenterInfo({
      label,
      value: SERIES[index].toString(),
    });
  };

  const options = {
    chart: {
      type: "donut",
      fontFamily: "Outfit, sans-serif",

      events: {
        // When hovering the cursor over a portion (Al pasar el cursor sobre una porción)
        dataPointMouseEnter: (event, chartContext, config) => {
          const index = config.dataPointIndex;

          if (index >= 0) {
            updateCenterInfo(index);
          }
        },

        // Upon moving the cursor away from a portion (Al retirar el cursor de una porción)
        dataPointMouseLeave: () => {
          if (selectedIndex !== null) {
            // Retain the selected value and change only the label. (Conserva el valor seleccionado y cambia solamente el label)
            setCenterInfo((prev) => ({
              ...prev,
              label: "Total",
            }));
          } else {
            resetCenterInfo();
          }
        },

        // Control selection and deselection via clicks (Controla la selección y deselección mediante clic)
        dataPointSelection: (event, chartContext, config) => {
          const index = config.dataPointIndex;

          if (index < 0) return;

          if (selectedIndex === index) {
            // Deselect the portion and restore the total (Deselecciona la porción y restaura el total)
            resetCenterInfo();
          } else {
            // Select a new portion (Selecciona una nueva porción)
            setSelectedIndex(index);
            updateCenterInfo(index);
          }
        },
      },
    },

    labels: LABELS,

    colors: ["#3641f5", "#7592ff", "#dde9ff"],

    legend: {
      position: "bottom",
      fontFamily: "Outfit, sans-serif",
      fontSize: "14px",

      labels: {
        colors: isDark ? "#99a1af" : "#364153",
      },

      markers: {
        width: 8,
        height: 8,
      },
    },

    dataLabels: {
      enabled: false,
    },

    tooltip: {
      enabled: false,
    },

    states: {
      hover: {
        filter: {
          type: "none",
        },
      },
      active: {
        filter: {
          type: "darken",
          value: 0.25,
        },
      },
    },

    plotOptions: {
      pie: {
        expandOnClick: false,

        donut: {
          size: "70%",

          labels: {
            show: true,

            name: {
              show: true,
              offsetY: 20,
              fontSize: "14px",
              fontWeight: 400,
              color: isDark ? "#ffffff99" : "#6a7282",
            },

            value: {
              show: true,
              offsetY: -15,
              fontSize: "24px",
              fontWeight: 600,
              color: isDark ? "#ffffffe6" : "#1e2939",
              formatter: () => centerInfo.value,
            },

            total: {
              show: true,
              showAlways: true,
              label: centerInfo.label,
              fontSize: "14px",
              fontWeight: 400,
              color: isDark ? "#ffffff99" : "#6a7282",
              formatter: () => centerInfo.value,
            },
          },
        },
      },
    },

    stroke: {
      show: false,
    },
  };

  return (
    <div
      id="chartSeven"
      className="chartDarkStyle"
      style={{ minHeight: "290px" }}
      onMouseLeave={() => {
        if (selectedIndex !== null) {
          setCenterInfo((prev) => ({
            ...prev,
            label: "Total",
          }));
        } else {
          resetCenterInfo();
        }
      }}
    >
      <Chart options={options} series={SERIES} type="donut" height={290} />
    </div>
  );
}
