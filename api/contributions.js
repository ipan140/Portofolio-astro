export default async function handler(req, res) {
  // Set CORS headers
  res.setHeader("Access-Control-Allow-Credentials", true);
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,OPTIONS");
  res.setHeader(
    "Access-Control-Allow-Headers",
    "X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version",
  );

  if (req.method === "OPTIONS") {
    res.status(200).end();
    return;
  }

  const token = process.env.GITHUB_TOKEN;
  const username = req.query.username || "ipan140";
  const year = req.query.year;

  if (!token) {
    return res.status(200).json({
      fallback: true,
      message:
        "GITHUB_TOKEN environment variable not set in Vercel. Using fallback public API.",
    });
  }

  let dateArgs = "";
  if (year) {
    const fromDate = `${year}-01-01T00:00:00Z`;
    const toDate = `${year}-12-31T23:59:59Z`;
    dateArgs = `(from: "${fromDate}", to: "${toDate}")`;
  }

  const query = `
    query($login: String!) {
      user(login: $login) {
        contributionsCollection${dateArgs} {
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
        "User-Agent": "Portfolio-App",
      },
      body: JSON.stringify({
        query,
        variables: { login: username },
      }),
    });

    const data = await response.json();
    if (data.errors) {
      return res.status(500).json({ errors: data.errors });
    }

    const calendar =
      data?.data?.user?.contributionsCollection?.contributionCalendar;
    if (!calendar) {
      return res
        .status(404)
        .json({ error: "User or contributions calendar not found" });
    }

    const levelMap = {
      NONE: 0,
      FIRST_QUARTILE: 1,
      SECOND_QUARTILE: 2,
      THIRD_QUARTILE: 3,
      FOURTH_QUARTILE: 4,
    };

    const contributions = [];
    calendar.weeks.forEach((week) => {
      week.contributionDays.forEach((day) => {
        contributions.push({
          date: day.date,
          count: day.contributionCount,
          level: levelMap[day.contributionLevel] ?? 0,
        });
      });
    });

    const targetYear = year || String(new Date().getFullYear());

    return res.status(200).json({
      year: targetYear,
      totalContributions: calendar.totalContributions,
      contributions,
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
