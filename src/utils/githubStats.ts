import type {
  ContributionDay,
  ContributionWeek,
  GithubContributionsData,
  GithubStreakStats,
  MonthLabelPosition,
} from "../types/github";

const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function parseIsoDateParts(dateStr: string): { year: number; month: number; day: number } | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr);
  if (!match) return null;
  return {
    year: Number(match[1]),
    month: Number(match[2]),
    day: Number(match[3]),
  };
}

export function formatContributionDate(dateStr: string): string {
  const parts = parseIsoDateParts(dateStr);
  if (!parts) return dateStr;
  const utcDate = new Date(Date.UTC(parts.year, parts.month - 1, parts.day));
  return utcDate.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function formatLastUpdated(isoTimestamp: string): string {
  const parsed = new Date(isoTimestamp);
  if (Number.isNaN(parsed.getTime())) return isoTimestamp;
  return parsed.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function flattenContributionDays(weeks: ContributionWeek[]): ContributionDay[] {
  const allDays = weeks.flatMap((week) => week.contributionDays ?? []);
  return [...allDays].sort((a, b) => a.date.localeCompare(b.date));
}

export function calculateGithubStats(
  data: GithubContributionsData
): GithubStreakStats | null {
  if (!data || !Array.isArray(data.weeks) || data.weeks.length === 0) {
    return null;
  }

  const days = flattenContributionDays(data.weeks);
  if (days.length === 0) {
    return null;
  }

  // Longest streak across the displayed period
  let longestStreak = 0;
  let runningStreak = 0;

  for (const day of days) {
    if (day.contributionCount > 0) {
      runningStreak += 1;
      if (runningStreak > longestStreak) {
        longestStreak = runningStreak;
      }
    } else {
      runningStreak = 0;
    }
  }

  // Current streak: if today's count is 0 (day in progress), check from yesterday
  let startIndex = days.length - 1;
  if (
    days[startIndex].contributionCount === 0 &&
    startIndex > 0 &&
    days[startIndex - 1].contributionCount > 0
  ) {
    startIndex -= 1;
  }

  let currentStreak = 0;
  for (let i = startIndex; i >= 0; i -= 1) {
    if (days[i].contributionCount > 0) {
      currentStreak += 1;
    } else {
      break;
    }
  }

  const totalContributions =
    typeof data.totalContributions === "number"
      ? data.totalContributions
      : days.reduce((sum, day) => sum + day.contributionCount, 0);

  return {
    totalContributions,
    currentStreak,
    longestStreak,
  };
}

export function getMonthLabels(weeks: ContributionWeek[]): MonthLabelPosition[] {
  const positions: MonthLabelPosition[] = [];
  let lastMonthKey = "";
  let lastWeekIndex = -99;

  weeks.forEach((week, weekIndex) => {
    const firstDay = week.contributionDays?.[0];
    if (!firstDay) return;

    const parts = parseIsoDateParts(firstDay.date);
    if (!parts) return;

    const monthKey = `${parts.year}-${parts.month}`;
    if (monthKey !== lastMonthKey) {
      // Avoid cramped label overlap on the first partial week or adjacent weeks
      if (weekIndex - lastWeekIndex >= 3) {
        positions.push({
          label: MONTH_NAMES[parts.month - 1],
          weekIndex,
        });
        lastWeekIndex = weekIndex;
      }
      lastMonthKey = monthKey;
    }
  });

  return positions;
}
