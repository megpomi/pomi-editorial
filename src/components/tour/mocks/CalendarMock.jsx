import React from "react";

// The real Calendar screen, shown as it appears in the app.
const calendarScreen =
  "https://base44.app/api/apps/6afc241cb31d2d0419b1358b/files/mp/public/6afc241cb31d2d0419b1358b/743e205fdb1258aa55c97475eb091921_pomi-calendar.png";

export default function CalendarMock() {
  return (
    <img
      src={calendarScreen}
      alt="The Pomi Calendar screen: November laid out by month, with period days marked, the fertile window shaded, the expected ovulation day ringed, and a link to log historical periods."
      className="w-full rounded-[2px] border border-border"
      loading="lazy"
    />
  );
}