import { fullSchedule, outdoorFullSchedule } from "@data/siteData";
import type { Locale } from "../i18n/config";
import {
  getScheduleSeasonCopy,
  getScheduleUi,
  getCalendarDayLabels,
  translateScheduleClass,
} from "../i18n/schedule";
import type { ScheduleSeasonKind } from "./scheduleSeason";

type DaySchedule = typeof fullSchedule.monday;

function formatSlotLine(slots: DaySchedule, locale: Locale): string {
  return slots
    .map((slot) => {
      const classLabel = translateScheduleClass(locale, slot.class);
      if (slot.class === "Open Availability") {
        return slot.time;
      }
      return `${slot.time} (${classLabel})`;
    })
    .join(" · ");
}

export function getContactHoursLines(
  season: ScheduleSeasonKind,
  locale: Locale = "en",
): string[] {
  const schedule =
    season === "spring-fall" ? outdoorFullSchedule : fullSchedule;
  const seasonCopy = getScheduleSeasonCopy(locale);
  const dayLabels = getCalendarDayLabels(locale);
  const scheduleUi = getScheduleUi(locale);

  const seasonBlock =
    season === "spring-fall" ? seasonCopy.springFall : seasonCopy.summerWinter;

  const weekdayLine = `${dayLabels[0]}–${dayLabels[4]}: ${formatSlotLine(schedule.monday, locale)}`;
  const saturdayLine =
    schedule.saturday.length > 0
      ? `${dayLabels[5]}: ${formatSlotLine(schedule.saturday, locale)}`
      : `${dayLabels[5]}: ${scheduleUi.noTraining}`;
  const sundayLine = `${dayLabels[6]}: ${scheduleUi.noTraining}`;

  return [
    `${seasonBlock.title} (${seasonBlock.description})`,
    weekdayLine,
    saturdayLine,
    sundayLine,
  ];
}
