import Flatpickr from "react-flatpickr";
import "flatpickr/dist/flatpickr.min.css";
import { useState } from "react";

const DateRangePicker = () => {
  // We initialize the state using a function so that it automatically calculates the current range (Inicializamos el estado con una función para que calcule el rango actual automáticamente)
  const [dateRange, setDateRange] = useState(() => {
    const today = new Date();
    const pastDate = new Date();
    pastDate.setDate(today.getDate() - 6); // Example: 6 days back to reach the 3rd, if today is the 9th (Ejemplo: 6 días atrás para llegar al día 3 si hoy es 9)
    return [pastDate, today]; // This tells Flatpickr the startRange and the endRange (Esto le indica a Flatpickr el startRange y el endRange)
  });

  return (
    <div className="flatpickr-wrapper">
      <Flatpickr
        value={dateRange}
        onChange={(selectedDates) => setDateRange(selectedDates)}
        options={{
          mode: "range",
          dateFormat: "M j",
          locale: {
            rangeSeparator: " - ",
          },
          monthSelectorType: "static",
          disableMobile: true,
          static: true,
        }}
        placeholder="Select date range"
        className="datepicker shadow-xs rtl:pr-8.5 flatpickr-input h-10 w-10 rounded-lg border border-gray-200 bg-white py-2.5 pl-[34px] pr-4 text-sm font-medium text-transparent outline-none focus:border-gray-200 focus:outline-none focus:ring-0 focus-visible:outline-none dark:border-gray-700 dark:bg-gray-800 dark:text-transparent dark:focus:border-gray-700 xl:w-full xl:max-w-fit xl:pl-11 xl:text-gray-700 xl:dark:text-gray-400 rtl:pl-4 rtl:xl:pl-4 rtl:xl:pr-11"
      />
    </div>
  );
};

export default DateRangePicker;
