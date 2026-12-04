import type {
  ContributionDay,
  ContributionLevel,
  ContributionWeek,
  GithubContributionsData,
  GithubStreakStats,
  LiveGithubContributionsResponse,
  MonthLabelPosition,
} from "../types/github";

const CONTRIBUTION_LEVELS: ContributionLevel[] = [
  "NONE",
  "FIRST_QUARTILE",
  "SECOND_QUARTILE",
  "THIRD_QUARTILE",
  "FOURTH_QUARTILE",
];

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

export function formatLastUpdated(isoTimestamp: string, includeTime = false): string {
  const parsed = new Date(isoTimestamp);
  if (Number.isNaN(parsed.getTime())) return isoTimestamp;

  if (includeTime) {
    return parsed.toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
    });
  }

  return parsed.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function normalizeLiveGithubContributions(
  username: string,
  payload: unknown
): GithubContributionsData | null {
  if (!payload || typeof payload !== "object") return null;

  const data = payload as LiveGithubContributionsResponse;
  if (!Array.isArray(data.contributions) || data.contributions.length === 0) {
    return null;
  }

  const days: ContributionDay[] = [];
  for (const entry of data.contributions) {
    if (!entry || typeof entry.date !== "string" || !parseIsoDateParts(entry.date)) {
      continue;
    }

    const levelIndex = Number.isInteger(entry.level) ? entry.level : 0;
    const contributionLevel =
      CONTRIBUTION_LEVELS[Math.min(Math.max(levelIndex, 0), CONTRIBUTION_LEVELS.length - 1)] ??
      "NONE";

    const contributionCount =
      typeof entry.count === "number" && Number.isFinite(entry.count) && entry.count >= 0
        ? entry.count
        : 0;

    days.push({
      date: entry.date,
      contributionCount,
      contributionLevel,
    });
  }

  if (days.length === 0) return null;

  days.sort((a, b) => a.date.localeCompare(b.date));

  const weeks: ContributionWeek[] = [];
  let currentWeek: ContributionDay[] = [];

  for (const day of days) {
    const weekday = new Date(`${day.date}T00:00:00Z`).getUTCDay();
    if (weekday === 0 && currentWeek.length > 0) {
      weeks.push({ contributionDays: currentWeek });
      currentWeek = [];
    }
    currentWeek.push(day);
  }

  if (currentWeek.length > 0) {
    weeks.push({ contributionDays: currentWeek });
  }

  const totalFromApi =
    typeof data.total?.lastYear === "number" && Number.isFinite(data.total.lastYear)
      ? data.total.lastYear
      : null;

  return {
    username,
    lastUpdated: new Date().toISOString(),
    source: "live",
    range: {
      from: days[0].date,
      to: days[days.length - 1].date,
    },
    totalContributions:
      totalFromApi ?? days.reduce((sum, day) => sum + day.contributionCount, 0),
    weeks,
  };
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
