export type ContributionLevel =
  | "NONE"
  | "FIRST_QUARTILE"
  | "SECOND_QUARTILE"
  | "THIRD_QUARTILE"
  | "FOURTH_QUARTILE";

export interface ContributionDay {
  date: string;
  contributionCount: number;
  contributionLevel: ContributionLevel;
}

export interface ContributionWeek {
  contributionDays: ContributionDay[];
}

export interface GithubContributionsData {
  username: string;
  lastUpdated: string | null;
  source?: "live" | "fallback";
  range?: {
    from: string;
    to: string;
  };
  totalContributions: number | null;
  weeks: ContributionWeek[];
}

export interface LiveGithubContributionEntry {
  date: string;
  count: number;
  level: number;
}

export interface LiveGithubContributionsResponse {
  total?: Record<string, number | undefined>;
  contributions?: LiveGithubContributionEntry[];
}

export interface GithubStreakStats {
  totalContributions: number;
  currentStreak: number;
  longestStreak: number;
}

export interface MonthLabelPosition {
  label: string;
  weekIndex: number;
}
