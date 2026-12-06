/** The subset of a repository returned by the GitHub API that the site uses. */
export interface Repository {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  fork: boolean;
  updated_at: string;
  pushed_at?: string;
  topics?: string[];
}

const REPOS_URL = 'https://api.github.com/users/LeadOn/repos?per_page=100&sort=pushed';

/** Public repositories without forks, most recently pushed first. */
export async function fetchRepositories(signal?: AbortSignal): Promise<Repository[]> {
  const res = await fetch(REPOS_URL, {
    signal,
    headers: { Accept: 'application/vnd.github+json' },
  });
  if (!res.ok) throw new Error(`GitHub ${res.status}`);
  const data = (await res.json()) as Repository[];
  const time = (r: Repository) => Date.parse(r.pushed_at ?? r.updated_at);
  return data.filter((r) => !r.fork).sort((a, b) => time(b) - time(a));
}
