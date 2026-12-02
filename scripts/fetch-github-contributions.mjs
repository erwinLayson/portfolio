import fs from "node:fs/promises";
import path from "node:path";

const GITHUB_USERNAME = process.env.GITHUB_USERNAME || "erwinLayson";
const TOKEN = process.env.GH_CONTRIBUTIONS_TOKEN || process.env.GITHUB_TOKEN;
const OUTPUT_PATH = path.resolve(process.cwd(), "public/data/github-contributions.json");

const LEVEL_MAP = [
  "NONE",
  "FIRST_QUARTILE",
  "SECOND_QUARTILE",
  "THIRD_QUARTILE",
  "FOURTH_QUARTILE",
];

const QUERY = `
  query ($username: String!, $from: DateTime!, $to: DateTime!) {
    user(login: $username) {
      contributionsCollection(from: $from, to: $to) {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              date
              contributionCount
              contributionLevel
            }
          }
        }
      }
    }
  }
`;

async function fetchViaGraphQL() {
  const toDate = new Date();
  const fromDate = new Date(toDate);
  fromDate.setUTCFullYear(fromDate.getUTCFullYear() - 1);

  const response = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${TOKEN}`,
      "Content-Type": "application/json",
      "User-Agent": "portfolio-github-activity-sync",
    },
    body: JSON.stringify({
      query: QUERY,
      variables: {
        username: GITHUB_USERNAME,
        from: fromDate.toISOString(),
        to: toDate.toISOString(),
      },
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`GitHub GraphQL API HTTP ${response.status}: ${errorText}`);
  }

  const payload = await response.json();

  if (payload.errors?.length) {
    const messages = payload.errors.map((err) => err.message).join("; ");
    throw new Error(`GitHub GraphQL API error: ${messages}`);
  }

  const calendar = payload.data?.user?.contributionsCollection?.contributionCalendar;
  if (!calendar || !Array.isArray(calendar.weeks)) {
    throw new Error(`No contribution calendar returned for user "${GITHUB_USERNAME}".`);
  }

  return {
    username: GITHUB_USERNAME,
    lastUpdated: toDate.toISOString(),
    range: {
      from: fromDate.toISOString().slice(0, 10),
      to: toDate.toISOString().slice(0, 10),
    },
    totalContributions: calendar.totalContributions,
    weeks: calendar.weeks.map((week) => ({
      contributionDays: week.contributionDays.map((day) => ({
        date: day.date,
        contributionCount: day.contributionCount,
        contributionLevel: day.contributionLevel,
      })),
    })),
  };
}

async function fetchViaPublicCalendar() {
  const response = await fetch(
    `https://github.com/users/${encodeURIComponent(GITHUB_USERNAME)}/contributions`,
    {
      headers: {
        "User-Agent": "portfolio-github-activity-sync",
      },
    }
  );

  if (!response.ok) {
    throw new Error(`GitHub public contributions HTTP ${response.status}`);
  }

  const html = await response.text();

  const totalMatch = /<h2[^>]*id="js-contribution-activity-description"[^>]*>\s*([\d,]+)\s+contributions?/i.exec(
    html
  );

  const tooltipCounts = new Map();
  const tooltipRegex = /<tool-tip[^>]*for="([^"]+)"[^>]*>([^<]+)<\/tool-tip>/g;
  let tooltipMatch;
  while ((tooltipMatch = tooltipRegex.exec(html)) !== null) {
    const [, forId, text] = tooltipMatch;
    const countMatch = /^(\d+)\s+contribution/i.exec(text.trim());
    tooltipCounts.set(forId, countMatch ? Number(countMatch[1]) : 0);
  }

  const dayRegex = /<td\b([^>]*)class="ContributionCalendar-day"([^>]*)><\/td>/g;
  const days = [];
  let dayMatch;
  while ((dayMatch = dayRegex.exec(html)) !== null) {
    const attrs = `${dayMatch[1]} ${dayMatch[2]}`;
    const dateMatch = /data-date="(\d{4}-\d{2}-\d{2})"/.exec(attrs);
    const levelMatch = /data-level="([0-4])"/.exec(attrs);
    const idMatch = /id="([^"]+)"/.exec(attrs);

    if (!dateMatch || !levelMatch) continue;

    const date = dateMatch[1];
    const levelIndex = Number(levelMatch[1]);
    const id = idMatch?.[1] ?? "";
    const contributionCount = tooltipCounts.get(id) ?? 0;

    days.push({
      date,
      contributionCount,
      contributionLevel: LEVEL_MAP[levelIndex] ?? "NONE",
    });
  }

  if (days.length === 0) {
    throw new Error(`Could not parse public contribution days for "${GITHUB_USERNAME}".`);
  }

  days.sort((a, b) => a.date.localeCompare(b.date));

  const weeks = [];
  let currentWeek = [];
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

  const parsedTotal = totalMatch
    ? Number(totalMatch[1].replace(/,/g, ""))
    : days.reduce((sum, d) => sum + d.contributionCount, 0);

  return {
    username: GITHUB_USERNAME,
    lastUpdated: new Date().toISOString(),
    range: {
      from: days[0].date,
      to: days[days.length - 1].date,
    },
    totalContributions: parsedTotal,
    weeks,
  };
}

async function fetchContributions() {
  const output = TOKEN ? await fetchViaGraphQL() : await fetchViaPublicCalendar();

  await fs.mkdir(path.dirname(OUTPUT_PATH), { recursive: true });
  await fs.writeFile(OUTPUT_PATH, `${JSON.stringify(output, null, 2)}\n`, "utf8");

  console.log(
    `Updated ${OUTPUT_PATH} for ${GITHUB_USERNAME}: ${output.totalContributions} contributions across ${output.weeks.length} weeks.`
  );
}

fetchContributions().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
