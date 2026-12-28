interface ContributionDay {
  date: string;
  count: number;
  level: number;
}

const LEVEL_MAP: Record<string, number> = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

export default async function handler(req: any, res: any) {
  const username =
    (typeof req.query?.username === "string" && req.query.username.trim()) ||
    "ipan140";
  const currentYear = new Date().getFullYear();
  const year =
    (typeof req.query?.year === "string" && req.query.year.trim()) ||
    String(currentYear);
  const token = process.env.GITHUB_TOKEN;

  if (!token) {
    return res.status(200).json({ fallback: true });
  }

  const from = `${year}-01-01T00:00:00Z`;
  const to = `${year}-12-31T23:59:59Z`;

  const query = `
    query ($login: String!, $from: DateTime!, $to: DateTime!) {
      user(login: $login) {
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

  try {
    const response = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        "User-Agent": "portofolio-astro",
      },
      body: JSON.stringify({
        query,
        variables: { login: username, from, to },
      }),
    });

    if (!response.ok) {
      return res.status(200).json({ fallback: true });
    }

    const json = await response.json();
    const calendar =
      json?.data?.user?.contributionsCollection?.contributionCalendar;

    if (!calendar) {
      return res.status(200).json({ fallback: true });
    }

    const contributions: ContributionDay[] = [];
    for (const week of calendar.weeks ?? []) {
      for (const day of week.contributionDays ?? []) {
        contributions.push({
          date: day.date,
          count: day.contributionCount,
          level: LEVEL_MAP[day.contributionLevel] ?? 0,
        });
      }
    }

    res.setHeader("Cache-Control", "s-maxage=300, stale-while-revalidate=600");
    return res.status(200).json({
      year,
      totalContributions: calendar.totalContributions,
      contributions,
    });
  } catch {
    return res.status(200).json({ fallback: true });
  }
}
