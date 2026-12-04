import { useEffect, useMemo, useState } from "react";
import { motion as Motion } from "framer-motion";
import { FaArrowRight, FaGithub } from "react-icons/fa";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import ContentHeader from "../shared/ContentHeader";
import type {
  ContributionDay,
  ContributionLevel,
  GithubContributionsData,
} from "../../types/github";
import {
  calculateGithubStats,
  formatContributionDate,
  formatLastUpdated,
  getMonthLabels,
  normalizeLiveGithubContributions,
} from "../../utils/githubStats";

const GITHUB_USERNAME = "erwinLayson";
const GITHUB_PROFILE_URL = `https://github.com/${GITHUB_USERNAME}`;
const LIVE_CONTRIBUTIONS_API_URL = `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`;
const LIVE_FETCH_TIMEOUT_MS = 6000;

const LEGEND_LEVELS: { level: ContributionLevel; label: string }[] = [
  { level: "NONE", label: "No contributions" },
  { level: "FIRST_QUARTILE", label: "Low contributions" },
  { level: "SECOND_QUARTILE", label: "Moderate contributions" },
  { level: "THIRD_QUARTILE", label: "High contributions" },
  { level: "FOURTH_QUARTILE", label: "Highest contributions" },
];

const WEEKDAY_LABELS = [
  { index: 1, label: "Mon" },
  { index: 3, label: "Wed" },
  { index: 5, label: "Fri" },
];

function formatCountLabel(count: number): string {
  return count === 1 ? "1 contribution" : `${count} contributions`;
}

function formatDayStreak(days: number): string {
  return days === 1 ? "1 day" : `${days} days`;
}

export function GithubActivity() {
  const prefersReducedMotion = useReducedMotion();
  const [data, setData] = useState<GithubContributionsData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [activeDay, setActiveDay] = useState<ContributionDay | null>(null);

  useEffect(() => {
    let isMounted = true;
    const unmountController = new AbortController();

    async function fetchLiveContributions(): Promise<GithubContributionsData | null> {
      const requestController = new AbortController();
      const timeoutId = window.setTimeout(
        () => requestController.abort(),
        LIVE_FETCH_TIMEOUT_MS
      );
      const handleParentAbort = () => requestController.abort();
      unmountController.signal.addEventListener("abort", handleParentAbort, {
        once: true,
      });

      try {
        const response = await fetch(LIVE_CONTRIBUTIONS_API_URL, {
          cache: "no-store",
          signal: requestController.signal,
        });
        if (!response.ok) return null;

        const rawPayload: unknown = await response.json();
        return normalizeLiveGithubContributions(GITHUB_USERNAME, rawPayload);
      } catch {
        return null;
      } finally {
        window.clearTimeout(timeoutId);
        unmountController.signal.removeEventListener("abort", handleParentAbort);
      }
    }

    async function fetchFallbackSnapshot(): Promise<GithubContributionsData> {
      const response = await fetch(
        `${import.meta.env.BASE_URL}data/github-contributions.json`,
        {
          cache: "no-store",
          signal: unmountController.signal,
        }
      );
      if (!response.ok) {
        throw new Error(`Unable to load contribution data (HTTP ${response.status}).`);
      }
      const parsed = (await response.json()) as GithubContributionsData;
      return { ...parsed, source: "fallback" };
    }

    async function loadContributions() {
      try {
        const liveData = await fetchLiveContributions();
        if (unmountController.signal.aborted) return;

        const resolvedData = liveData ?? (await fetchFallbackSnapshot());
        if (isMounted) {
          setData(resolvedData);
          setErrorMessage(null);
        }
      } catch (err) {
        if (unmountController.signal.aborted) return;
        if (isMounted) {
          setErrorMessage(
            err instanceof Error
              ? err.message
              : "GitHub contribution data is currently unavailable."
          );
        }
      } finally {
        if (isMounted && !unmountController.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadContributions();
    return () => {
      isMounted = false;
      unmountController.abort();
    };
  }, []);

  const stats = useMemo(() => {
    if (!data) return null;
    return calculateGithubStats(data);
  }, [data]);

  const monthLabels = useMemo(() => {
    if (!data?.weeks?.length) return [];
    return getMonthLabels(data.weeks);
  }, [data]);

  const hasCalendarData = Boolean(data && data.weeks.length > 0 && stats !== null);

  return (
    <section
      aria-label="GitHub Contribution Activity"
      className="py-16 md:py-24 px-4 md:px-10 max-w-6xl mx-auto flex flex-col gap-12"
    >
      <ContentHeader
        eyebrow="Open Source"
        label="GitHub"
        accent="Activity"
        subtitle="My actual daily coding activity and commit consistency over the last 12 months."
        prefersReducedMotion={prefersReducedMotion}
      />

      {/* Statistics Row — displayed only when accurately calculated from real data */}
      {hasCalendarData && stats && (
        <Motion.div
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 py-4 border-y border-[var(--color-sand)]"
          initial={prefersReducedMotion ? {} : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex flex-col items-center sm:items-start gap-1">
            <span className="text-xs font-semibold tracking-[0.18em] uppercase text-[var(--color-mocha)]">
              Last 12 Months
            </span>
            <p className="text-3xl sm:text-4xl font-bold font-['Space_Grotesk'] text-[var(--color-espresso)]">
              {stats.totalContributions.toLocaleString()}
            </p>
            <span className="text-sm text-[var(--color-espresso)]/70">
              Total Contributions
            </span>
          </div>

          <div className="flex flex-col items-center sm:items-start gap-1 sm:border-l sm:border-[var(--color-sand)] sm:pl-8">
            <span className="text-xs font-semibold tracking-[0.18em] uppercase text-[var(--color-mocha)]">
              Active Momentum
            </span>
            <p className="text-3xl sm:text-4xl font-bold font-['Space_Grotesk'] text-[var(--color-espresso)]">
              {formatDayStreak(stats.currentStreak)}
            </p>
            <span className="text-sm text-[var(--color-espresso)]/70">
              Current Streak
            </span>
          </div>

          <div className="flex flex-col items-center sm:items-start gap-1 sm:border-l sm:border-[var(--color-sand)] sm:pl-8">
            <span className="text-xs font-semibold tracking-[0.18em] uppercase text-[var(--color-mocha)]">
              Personal Best
            </span>
            <p className="text-3xl sm:text-4xl font-bold font-['Space_Grotesk'] text-[var(--color-espresso)]">
              {formatDayStreak(stats.longestStreak)}
            </p>
            <span className="text-sm text-[var(--color-espresso)]/70">
              Longest Streak
            </span>
          </div>
        </Motion.div>
      )}

      {/* Contribution Calendar or Graceful Unavailable State */}
      <Motion.div
        className="flex flex-col gap-5"
        initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55 }}
      >
        {isLoading ? (
          <div className="py-12 text-center text-sm text-[var(--color-espresso)]/70">
            Loading GitHub contribution activity...
          </div>
        ) : errorMessage || !hasCalendarData || !data || !stats ? (
          <div className="py-10 px-6 rounded-2xl bg-[var(--color-sand)]/35 flex flex-col items-center text-center gap-4">
            <FaGithub className="w-8 h-8 text-[var(--color-mocha)]" />
            <div className="max-w-lg flex flex-col gap-1.5">
              <p className="text-base font-semibold text-[var(--color-espresso)]">
                {errorMessage
                  ? "Contribution calendar is temporarily unavailable"
                  : "No GitHub contribution data found"}
              </p>
              <p className="text-sm text-[var(--color-espresso)]/75 leading-relaxed">
                {errorMessage
                  ? "Live GitHub contribution data could not be loaded right now. You can inspect activity directly on GitHub."
                  : "GitHub contribution metrics are currently unavailable. Visit GitHub directly to view live activity."}
              </p>
            </div>
            <a
              href={GITHUB_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--color-mocha)] hover:bg-[var(--color-espresso)] text-white text-sm font-semibold transition-colors duration-300"
            >
              <FaGithub className="w-4 h-4" />
              <span>View @{data?.username || "erwinLayson"} on GitHub</span>
            </a>
          </div>
        ) : (
          <div className="flex flex-col gap-5">
            {/* GitHub-style Calendar Header: Total contributions in the last year + profile link */}
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h3 className="text-lg sm:text-xl font-semibold font-['Space_Grotesk'] text-[var(--color-espresso)]">
                {stats.totalContributions.toLocaleString()} contributions in the last year
              </h3>

              <a
                href={GITHUB_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group/gh inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[var(--color-mocha)] hover:text-[var(--color-espresso)] transition-colors"
              >
                <FaGithub className="w-4 h-4" />
                <span>@{data.username}</span>
                <FaArrowRight className="w-3 h-3 transition-transform duration-300 group-hover/gh:translate-x-0.5" />
              </a>
            </div>

            {/* Scrollable Calendar Grid for Mobile/Tablet Responsiveness */}
            <div className="w-full overflow-x-auto pt-8 pb-3 -mt-4">
              <div className="inline-flex flex-col gap-2 min-w-max mx-auto">
                {/* Month Labels Row */}
                <div className="flex items-center pl-9">
                  <div
                    className="grid gap-[3px] text-[11px] font-medium text-[var(--color-espresso)]/70"
                    style={{
                      gridTemplateColumns: `repeat(${data.weeks.length}, var(--contrib-cell-size))`,
                    }}
                  >
                    {monthLabels.map((month) => (
                      <span
                        key={`${month.label}-${month.weekIndex}`}
                        style={{ gridColumnStart: month.weekIndex + 1 }}
                        className="whitespace-nowrap"
                      >
                        {month.label}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Weekday Labels + 53-Week Grid */}
                <div className="flex gap-2.5 items-start">
                  {/* Weekday Labels (Mon, Wed, Fri) */}
                  <div className="grid grid-rows-7 gap-[3px] text-[11px] font-medium text-[var(--color-espresso)]/65 w-6 shrink-0">
                    {Array.from({ length: 7 }).map((_, rowIndex) => {
                      const entry = WEEKDAY_LABELS.find((w) => w.index === rowIndex);
                      return (
                        <span
                          key={rowIndex}
                          className="h-[var(--contrib-cell-size)] flex items-center leading-none"
                        >
                          {entry ? entry.label : ""}
                        </span>
                      );
                    })}
                  </div>

                  {/* Contribution Weeks */}
                  <div
                    className="grid gap-[3px]"
                    style={{
                      gridTemplateColumns: `repeat(${data.weeks.length}, var(--contrib-cell-size))`,
                    }}
                    onMouseLeave={() => setActiveDay(null)}
                  >
                    {data.weeks.map((week, weekIdx) => (
                      <div key={weekIdx} className="grid grid-rows-7 gap-[3px]">
                        {week.contributionDays.map((day, dayIdx) => {
                          const isSelected = activeDay?.date === day.date;
                          const label = `${formatCountLabel(
                            day.contributionCount
                          )} on ${formatContributionDate(day.date)}`;

                          const horizontalPosClass =
                            weekIdx < 4
                              ? "left-0"
                              : weekIdx > data.weeks.length - 5
                                ? "right-0"
                                : "left-1/2 -translate-x-1/2";
                          const verticalPosClass =
                            dayIdx <= 1 ? "top-full mt-2" : "bottom-full mb-2";

                          const rowStartStyle =
                            dayIdx === 0 && weekIdx === 0 && week.contributionDays.length < 7
                              ? {
                                  gridRowStart:
                                    new Date(`${day.date}T00:00:00Z`).getUTCDay() + 1,
                                }
                              : undefined;

                          return (
                            <button
                              key={day.date}
                              type="button"
                              aria-label={label}
                              title={label}
                              style={rowStartStyle}
                              onMouseEnter={() => setActiveDay(day)}
                              onFocus={() => setActiveDay(day)}
                              onClick={() => setActiveDay(day)}
                              className={`relative contrib-cell contrib-level-${day.contributionLevel} cursor-pointer ${
                                isSelected ? "ring-2 ring-[var(--color-espresso)] z-20" : ""
                              }`}
                            >
                              {isSelected && (
                                <span
                                  role="tooltip"
                                  className={`pointer-events-none hidden sm:block absolute ${verticalPosClass} ${horizontalPosClass} z-30 whitespace-nowrap rounded-md bg-[var(--color-espresso)] px-2.5 py-1 text-[11px] font-medium text-[var(--color-ivory)] shadow-md`}
                                >
                                  {label}
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Bar: Active Day Readout / Last Updated & Warm Luxury Intensity Legend */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-1 text-xs text-[var(--color-espresso)]/70">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                <span>
                  {data.source === "live" && data.lastUpdated
                    ? `Live from GitHub • ${formatLastUpdated(data.lastUpdated, true)}`
                    : data.lastUpdated
                      ? `Last updated: ${formatLastUpdated(data.lastUpdated)}`
                      : "Synced from GitHub"}
                </span>
                {activeDay && (
                  <span className="text-[var(--color-mocha)] font-medium" aria-live="polite">
                    {formatCountLabel(activeDay.contributionCount)} on{" "}
                    {formatContributionDate(activeDay.date)}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-1.5 ml-auto" aria-label="Contribution intensity legend">
                <span className="mr-1">Less</span>
                {LEGEND_LEVELS.map((item) => (
                  <span
                    key={item.level}
                    title={item.label}
                    aria-label={item.label}
                    className={`inline-block w-3 h-3 rounded-[2px] contrib-level-${item.level}`}
                  />
                ))}
                <span className="ml-1">More</span>
              </div>
            </div>
          </div>
        )}
      </Motion.div>
    </section>
  );
}
