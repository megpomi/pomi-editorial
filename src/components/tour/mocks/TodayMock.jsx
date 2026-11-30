import React from "react";

// The real Today screen, shown as it appears in the app.
const todayScreen =
  "https://base44.app/api/apps/6afc241cb31d2d0419b1358b/files/mp/public/6afc241cb31d2d0419b1358b/cf3caee586a2e0cf939868af70a2675f_pomi-today.png";

export default function TodayMock() {
  return (
    // Fills the frame edge to edge, the way the donations panel does.
    <div className="-m-4 sm:-m-5">
      <img
        src={todayScreen}
        alt="The Pomi Today screen: day of the cycle, phase, next period and fertile window, with the day's log and journal prompt."
        className="block w-full"
        loading="lazy"
      />
    </div>
  );
}