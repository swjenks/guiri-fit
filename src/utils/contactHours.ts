import { fullSchedule, outdoorFullSchedule } from "@data/siteData";
import type { Locale } from "../i18n/config";
import { getScheduleUi, getCalendarDayLabels } from "../i18n/schedule";
import type { ScheduleSeasonKind } from "./scheduleSeason";
import {
  formatMinutes,
  getCalendarRange,
  type FullWeekSchedule,
} from "./classSchedule";

function formatDayWindow(full: FullWeekSchedule, days: (keyof FullWeekSchedule)[]) {
  const daySchedules = days.map((key) => full[key]);
  const range = getCalendarRange(daySchedules);
  return `${formatMinutes(range.start)}–${formatMinutes(range.end)}`;
}

export function getContactHoursLines(
  season: ScheduleSeasonKind,
  locale: Locale = "en",
): string[] {
  const schedule =
    season === "spring-fall" ? outdoorFullSchedule : fullSchedule;
  const dayLabels = getCalendarDayLabels(locale);
  const scheduleUi = getScheduleUi(locale);

  const weekdayWindow = formatDayWindow(schedule, [
    "monday",
    "tuesday",
    "wednesday",
    "thursday",
    "friday",
  ]);

  const saturdayWindow =
    schedule.saturday.length > 0
      ? formatDayWindow(schedule, ["saturday"])
      : null;

  const weekdayLine = `${dayLabels[0]}–${dayLabels[4]}: ${weekdayWindow}`;
  const saturdayLine = saturdayWindow
    ? `${dayLabels[5]}: ${saturdayWindow}`
    : `${dayLabels[5]}: ${scheduleUi.noTraining}`;
  const sundayLine = `${dayLabels[6]}: ${scheduleUi.noTraining}`;

  return [weekdayLine, saturdayLine, sundayLine];
}