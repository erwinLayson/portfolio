import fs from "node:fs/promises";
import path from "node:path";

const GITHUB_USERNAME = process.env.GITHUB_USERNAME || "erwinLayson";
const TOKEN = process.env.GH_CONTRIBUTIONS_TOKEN || process.env.GITHUB_TOKEN;
const OUTPUT_PATH = path.resolve(process.cwd(), "public/data/github-contributions.json");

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

async function fetchContributions() {
  if (!TOKEN) {
    throw new Error(
      "Missing GitHub token. Set GH_CONTRIBUTIONS_TOKEN or GITHUB_TOKEN in the environment."
    );
  }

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

  const output = {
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
