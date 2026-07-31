import { useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

const DAY_LABELS = ["S", "M", "T", "W", "T", "F", "S"];
const MONTH_LABELS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

function startOfDay(d) {
  const copy = new Date(d);
  copy.setHours(0, 0, 0, 0);
  return copy;
}

function buildMonthGrid(year, month) {
  const firstDay = new Date(year, month, 1);
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const startWeekday = firstDay.getDay();
  const cells = [];
  for (let i = 0; i < startWeekday; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(new Date(year, month, d));
  return cells;
}

export default function Calendar({ checkIn, checkOut, onChange }) {
  const today = startOfDay(new Date());
  const [viewDate, setViewDate] = useState(
    new Date(today.getFullYear(), today.getMonth(), 1)
  );

  const monthsToShow = [
    { year: viewDate.getFullYear(), month: viewDate.getMonth() },
    {
      year: viewDate.getMonth() === 11 ? viewDate.getFullYear() + 1 : viewDate.getFullYear(),
      month: (viewDate.getMonth() + 1) % 12,
    },
  ];

  const changeMonth = (dir) => {
    setViewDate((prev) => {
      const next = new Date(prev.getFullYear(), prev.getMonth() + dir, 1);
      return next;
    });
  };

  const handleDayClick = (day) => {
    if (!day || day < today) return;
    if (!checkIn || (checkIn && checkOut)) {
      onChange({ checkIn: day, checkOut: null });
    } else if (day <= checkIn) {
      onChange({ checkIn: day, checkOut: null });
    } else {
      onChange({ checkIn, checkOut: day });
    }
  };

  const isSameDay = (a, b) => a && b && startOfDay(a).getTime() === startOfDay(b).getTime();

  const dayState = (day) => {
    if (!day) return "";
    if (isSameDay(day, checkIn) || isSameDay(day, checkOut)) return "cal-day-selected";
    if (checkIn && checkOut && day > checkIn && day < checkOut) return "cal-day-in-range";
    return "";
  };

  return (
    <div className="calendar">
      <div className="calendar-header">
        <button
          type="button"
          className="calendar-nav"
          onClick={() => changeMonth(-1)}
          aria-label="Previous month"
        >
          <FiChevronLeft />
        </button>
        <span className="calendar-header-spacer" />
        <button
          type="button"
          className="calendar-nav"
          onClick={() => changeMonth(1)}
          aria-label="Next month"
        >
          <FiChevronRight />
        </button>
      </div>

      <div className="calendar-months">
        {monthsToShow.map(({ year, month }) => (
          <div className="calendar-month" key={`${year}-${month}`}>
            <p className="calendar-month-title">
              {MONTH_LABELS[month]} {year}
            </p>
            <div className="calendar-grid calendar-day-labels">
              {DAY_LABELS.map((d, i) => (
                <span key={i}>{d}</span>
              ))}
            </div>
            <div className="calendar-grid">
              {buildMonthGrid(year, month).map((day, i) => (
                <button
                  type="button"
                  key={i}
                  disabled={!day || day < today}
                  className={
                    "calendar-day " +
                    (!day ? "calendar-day-empty" : "") +
                    (day && day < today ? "calendar-day-disabled" : "") +
                    " " +
                    dayState(day)
                  }
                  onClick={() => handleDayClick(day)}
                >
                  {day ? day.getDate() : ""}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {(checkIn || checkOut) && (
        <div className="calendar-footer">
          <button
            type="button"
            className="calendar-clear"
            onClick={() => onChange({ checkIn: null, checkOut: null })}
          >
            Clear dates
          </button>
        </div>
      )}
    </div>
  );
}
