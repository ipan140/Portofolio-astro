import type { Project } from "../data/projects";

export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  topics?: string[];
  stargazers_count: number;
  forks_count: number;
  fork: boolean;
  archived: boolean;
  homepage: string | null;
  updated_at: string;
  pushed_at: string;
}

const LANGUAGE_ICONS: Record<string, string> = {
  TypeScript: "icon-[simple-icons--typescript]",
  JavaScript: "icon-[simple-icons--javascript]",
  Vue: "icon-[simple-icons--vuedotjs]",
  Astro: "icon-[simple-icons--astro]",
  Go: "icon-[simple-icons--go]",
  Rust: "icon-[simple-icons--rust]",
  Python: "icon-[simple-icons--python]",
  PHP: "icon-[simple-icons--php]",
  Blade: "icon-[simple-icons--laravel]",
  "C#": "icon-[simple-icons--dotnet]",
  HTML: "icon-[simple-icons--html5]",
  CSS: "icon-[simple-icons--css3]",
  Dart: "icon-[simple-icons--dart]",
};

export function getLanguageIcon(language: string | null): string {
  if (!language) return "icon-[lucide--folder-git-2]";
  return LANGUAGE_ICONS[language] ?? "icon-[lucide--code-2]";
}

const CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes
const repoCache = new Map<string, { data: GitHubRepo[]; timestamp: number }>();

export async function fetchGitHubProjects(
  username: string,
  fallback: Project[] = [],
  overrides: Record<string, Partial<Project>> = {},
): Promise<Project[]> {
  const cached = repoCache.get(username);
  let repos: GitHubRepo[] | null =
    cached && Date.now() - cached.timestamp < CACHE_TTL_MS ? cached.data : null;

  if (!repos) {
    const token = import.meta.env.GITHUB_TOKEN;
    const headers: Record<string, string> = {
      Accept: "application/vnd.github+json",
      "User-Agent": "portofolio-astro",
    };
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    try {
      const res = await fetch(
        `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=pushed&per_page=100`,
        { headers },
      );

      if (!res.ok) {
        console.warn(
          `[github] Failed to fetch repos for ${username}: ${res.status} ${res.statusText}`,
        );
        // Reuse stale cache if available
        if (cached) {
          repos = cached.data;
        } else {
          return fallback;
        }
      } else {
        repos = await res.json();
        repoCache.set(username, { data: repos!, timestamp: Date.now() });
      }
    } catch (err) {
      console.warn(`[github] Error fetching repos for ${username}:`, err);
      if (cached) {
        repos = cached.data;
      } else {
        return fallback;
      }
    }
  }

  if (!repos) return fallback;

  return repos
    .filter((repo) => !repo.fork && !repo.archived)
    .map((repo) => {
      const key = repo.name.toLowerCase();
      const custom = overrides[key] ?? {};
      const tech: string[] = [];
      if (repo.language) tech.push(repo.language);
      if (Array.isArray(repo.topics)) {
        for (const topic of repo.topics) {
          if (
            tech.length < 4 &&
            !tech.some((t) => t.toLowerCase() === topic.toLowerCase())
          ) {
            tech.push(topic);
          }
        }
      }

      const updatedDate = repo.pushed_at
        ? new Date(repo.pushed_at).toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
          })
        : "";

      return {
        name: custom.name ?? repo.name,
        description:
          custom.description ??
          repo.description ??
          "Open source repository on GitHub.",
        url: custom.url ?? repo.html_url,
        icon: custom.icon ?? getLanguageIcon(repo.language),
        image: custom.image,
        tech: custom.tech ?? tech,
        status:
          custom.status ??
          (repo.stargazers_count > 0
            ? `★ ${repo.stargazers_count} · ${updatedDate}`
            : updatedDate || "Public repository"),
        homepage: custom.homepage ?? repo.homepage ?? undefined,
        stars: repo.stargazers_count,
        language: repo.language ?? undefined,
      };
    });
}
