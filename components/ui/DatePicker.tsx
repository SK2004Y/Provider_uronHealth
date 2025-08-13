// "use client";

// import React from "react";
// import ReactDatePicker from "react-datepicker";
// import { CalendarIcon } from "lucide-react";

// interface DatePickerProps {
//   date: string;
//   onDateChange: (date: string) => void;
//   placeholder?: string;
// }

// const DatePicker: React.FC<DatePickerProps> = ({
//   date,
//   onDateChange,
//   placeholder,
// }) => {
//   const selectedDate = date ? new Date(date) : null;

//   return (
//     <div className="relative w-40">
//       <ReactDatePicker
//         selected={selectedDate}
//         onChange={(d) => onDateChange(d ? d.toISOString().split("T")[0] : "")}
//         placeholderText={placeholder} // NOW placeholder works!
//         className="border rounded-md p-2 pl-10 w-full"
//         dateFormat="yyyy-MM-dd"
//       />
//       <CalendarIcon
//         className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-400"
//         size={16}
//       />
//     </div>
//   );
// };

// export default DatePicker;




//2nd 
"use client";

import React from "react";
import ReactDatePicker from "react-datepicker";
import { CalendarIcon } from "lucide-react";
import "react-datepicker/dist/react-datepicker.css";

interface DateRangePickerProps {
  startDate: string;
  endDate: string;
  onStartDateChange: (date: string) => void;
  onEndDateChange: (date: string) => void;
}

const DateRangePicker: React.FC<DateRangePickerProps> = ({
  startDate,
  endDate,
  onStartDateChange,
  onEndDateChange,
}) => {
  const formatDate = (date: string) => (date ? new Date(date) : null);

  return (
    <div className="flex gap-4 flex-wrap">
      {/* Start Date */}
      <div className="relative w-40">
        <ReactDatePicker
          selected={formatDate(startDate)}
          onChange={(d) =>
            onStartDateChange(d ? d.toISOString().split("T")[0] : "")
          }
          placeholderText="Start Date"
          className="border rounded-md p-2 pl-10 w-full"
          dateFormat="yyyy-MM-dd"
        />
        <CalendarIcon
          className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-400"
          size={16}
        />
      </div>

      {/* End Date */}
      <div className="relative w-40">
        <ReactDatePicker
          selected={formatDate(endDate)}
          onChange={(d) =>
            onEndDateChange(d ? d.toISOString().split("T")[0] : "")
          }
          placeholderText="End Date"
          className="border rounded-md p-2 pl-10 w-full"
          dateFormat="yyyy-MM-dd"
        />
        <CalendarIcon
          className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-400"
          size={16}
        />
      </div>
    </div>
  );
};

export default DateRangePicker;
