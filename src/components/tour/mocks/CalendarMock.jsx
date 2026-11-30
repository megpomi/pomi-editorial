import React from "react";

// The real Calendar screen, shown as it appears in the app.
const calendarScreen =
  "https://base44.app/api/apps/6afc241cb31d2d0419b1358b/files/mp/public/6afc241cb31d2d0419b1358b/743e205fdb1258aa55c97475eb091921_pomi-calendar.png";

export default function CalendarMock() {
  return (
    // Fills the frame edge to edge, the way the donations panel does.
    <div className="-m-4 sm:-m-5">
      <img
        src={calendarScreen}
        alt="The Pomi Calendar screen: November laid out by month, with period days marked, the fertile window shaded, the expected ovulation day ringed, and a link to log historical periods."
        className="block w-full"
        loading="lazy"
      />
    </div>
  );
}