import React, { useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import "./CollegeCalendar.css";

const holidays = [
 { date: "2025-01-01", name: "New Year’s Day" },
  { date: "2025-01-14", name: "Makar Sankranti / Pongal" },
  { date: "2025-01-26", name: "Republic Day" },
  { date: "2025-02-26", name: "Maha Shivaratri" },
  { date: "2025-03-14", name: "Holi" },
  { date: "2025-03-30", name: "Ugadi / Gudi Padwa" },
  { date: "2025-04-10", name: "Ram Navami" },
  { date: "2025-04-14", name: "Dr. B.R. Ambedkar Jayanti" },
  { date: "2025-04-18", name: "Good Friday" },
  { date: "2025-04-21", name: "Mahavir Jayanti" },
  { date: "2025-05-12", name: "Buddha Purnima" },
  { date: "2025-06-06", name: "Bakrid / Eid al-Adha" },
  { date: "2025-06-27", name: "Muharram" },
  { date: "2025-08-15", name: "Independence Day" },
  { date: "2025-08-16", name: "Parsi New Year" },
  { date: "2025-08-27", name: "Ganesh Chaturthi" },
  { date: "2025-10-02", name: "Gandhi Jayanti" },
  { date: "2025-10-02", name: "Durga Puja Begins" },
  { date: "2025-10-06", name: "Maha Navami / Dussehra" },
  { date: "2025-10-20", name: "Eid-e-Milad" },
  { date: "2025-10-22", name: "Diwali (Deepavali)" },
  { date: "2025-10-23", name: "Govardhan Puja" },
  { date: "2025-10-24", name: "Bhai Dooj" },
  { date: "2025-11-07", name: "Chhath Puja" },
  { date: "2025-11-15", name: "Guru Nanak Jayanti" },
  { date: "2025-12-25", name: "Christmas Day" },
];

const HolidayCalendar = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());

  const handleDateChange = (date) => {
    setSelectedDate(date);
  };

  const isHoliday = (date) => {
    const formatted = date.toISOString().split("T")[0];
    const day = date.getDay();
    return holidays.find((h) => h.date === formatted) || day === 0 || day === 6;
  };

  const getHolidayName = (date) => {
    const formatted = date.toISOString().split("T")[0];
    const holiday = holidays.find((h) => h.date === formatted);
    if (holiday) return holiday.name;
    if (date.getDay() === 0) return "Sunday Holiday";
    if (date.getDay() === 6) return "Saturday Holiday";
    return null;
  };

  return (
    <div className="calendar-page">
      <div className="calendar-overlay">
        <div className="calendar-box">
          <h2>📅 College Holiday Calendar</h2>
          <Calendar
            onChange={handleDateChange}
            value={selectedDate}
            tileClassName={({ date }) =>
              isHoliday(date) ? "holiday-tile" : null
            }
          />

          {selectedDate && (
            <div className="info-box">
              {isHoliday(selectedDate) ? (
                <p>
                  🎉 <strong>{getHolidayName(selectedDate)}</strong> on{" "}
                  {selectedDate.toDateString()}
                </p>
              ) : (
                <p>No holiday on {selectedDate.toDateString()}</p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HolidayCalendar;
