import { NextResponse } from "next/server";
import { personalInfo } from "@/data/portfolio";

const USERNAME = personalInfo.github.replace("https://github.com/", "");
const TOKEN = process.env.GITHUB_TOKEN;

const QUERY = `
query($login: String!) {
  user(login: $login) {
    repositories(first: 100, ownerAffiliations: OWNER, orderBy: {field: UPDATED_AT, direction: DESC}) {
      totalCount
      nodes {
        stargazerCount
        primaryLanguage { name }
      }
    }
    contributionsCollection {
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
}`;

type ContributionLevel = "NONE" | "FIRST_QUARTILE" | "SECOND_QUARTILE" | "THIRD_QUARTILE" | "FOURTH_QUARTILE";

type GraphQLResponse = {
  data?: {
    user: {
      repositories: {
        totalCount: number;
        nodes: { stargazerCount: number; primaryLanguage: { name: string } | null }[];
      };
      contributionsCollection: {
        contributionCalendar: {
          totalContributions: number;
          weeks: { contributionDays: { date: string; contributionCount: number; contributionLevel: ContributionLevel }[] }[];
        };
      };
    } | null;
  };
  errors?: { message: string }[];
};

const LEVEL_MAP: Record<ContributionLevel, number> = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

export async function GET() {
  if (!TOKEN) {
    return NextResponse.json({ error: "GITHUB_TOKEN not set" }, { status: 500 });
  }

  try {
    const res = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        Authorization: `bearer ${TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ query: QUERY, variables: { login: USERNAME } }),
    });

    if (!res.ok) {
      return NextResponse.json({ error: "GitHub API error" }, { status: res.status });
    }

    // GraphQL reports errors (bad token scope, unknown user…) with a 200 status
    const { data, errors } = (await res.json()) as GraphQLResponse;
    const user = data?.user;
    if (errors?.length || !user) {
      return NextResponse.json({ error: "GitHub API error" }, { status: 502 });
    }

    // Stats
    const repos = user.repositories.nodes;
    const publicRepos = user.repositories.totalCount;
    const totalStars = repos.reduce((sum, r) => sum + (r.stargazerCount || 0), 0);

    const langMap: Record<string, number> = {};
    repos.forEach((r) => {
      if (r.primaryLanguage?.name) {
        langMap[r.primaryLanguage.name] = (langMap[r.primaryLanguage.name] || 0) + 1;
      }
    });
    const langTotal = Object.values(langMap).reduce((a, b) => a + b, 0);
    const topLangs = Object.entries(langMap)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([name, count]) => ({ name, count, pct: Math.round((count / langTotal) * 100) }));

    // Contributions
    const calendar = user.contributionsCollection.contributionCalendar;
    const contributions = calendar.weeks.flatMap((w) =>
      w.contributionDays.map((d) => ({
        date: d.date,
        count: d.contributionCount,
        level: LEVEL_MAP[d.contributionLevel] ?? 0,
      }))
    );

    return NextResponse.json(
      {
        stats: { publicRepos, totalStars, topLangs },
        contributions,
        totalContributions: calendar.totalContributions,
      },
      {
        headers: {
          "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
        },
      }
    );
  } catch {
    return NextResponse.json({ error: "Failed to fetch" }, { status: 500 });
  }
}
