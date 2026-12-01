import { useEffect, useState } from 'react';
import { AlertCircle, ArrowUpRight, BookOpen, GitFork, Github, Star } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';

interface GitHubProfile {
  public_repos: number;
  followers: number;
  following: number;
}

interface GitHubRepo {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  fork: boolean;
}

const LANG_COLORS: Record<string, string> = {
  JavaScript: '#EAB308',
  TypeScript: '#3178C6',
  Python: '#3572A5',
  Java: '#B07219',
  C: '#555555',
  'C++': '#F34B7D',
  HTML: '#E34C26',
  CSS: '#563D7C',
  Shell: '#16A34A',
  'Jupyter Notebook': '#DA5B0B',
};

export default function GitHubSection() {
  const [profile, setProfile] = useState<GitHubProfile | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const { githubUsername, githubUrl, name } = PORTFOLIO_PROFILE;

  useEffect(() => {
    let active = true;

    async function fetchGitHub() {
      try {
        setLoading(true);
        setErrorMsg(null);
        const [profileRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${githubUsername}`, {
            headers: { Accept: 'application/vnd.github.v3+json' },
          }),
          fetch(
            `https://api.github.com/users/${githubUsername}/repos?sort=updated&direction=desc&per_page=100`,
            { headers: { Accept: 'application/vnd.github.v3+json' } }
          ),
        ]);

        if (!profileRes.ok || !reposRes.ok) {
          const status = !profileRes.ok ? profileRes.status : reposRes.status;
          throw new Error(
            status === 403
              ? 'GitHub API rate limit reached. Repositories will load again after a short wait.'
              : 'Could not reach the GitHub API right now.'
          );
        }

        const profileData = (await profileRes.json()) as GitHubProfile;
        const reposData = (await reposRes.json()) as GitHubRepo[];

        if (active) {
          setProfile(profileData);
          const originals = reposData.filter((r) => !r.fork);
          setRepos((originals.length > 0 ? originals : reposData).slice(0, 6));
        }
      } catch (err) {
        if (active) {
          setErrorMsg(
            err instanceof Error
              ? err.message
              : 'Could not load GitHub repositories right now.'
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    fetchGitHub();
    return () => {
      active = false;
    };
  }, [githubUsername]);

  return (
    <section id="github" aria-label="GitHub Profile" className="py-20 md:py-28 bg-[#F8F6F0]">
      <div className="max-w-[1140px] mx-auto px-6 md:px-8">
        <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#96805E] mb-3">
          Open Source
        </p>
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-[#292722] mb-12 text-balance">
          GitHub &amp; <span className="italic font-normal text-[#96805E]">Repositories</span>
        </h2>

        {/* GitHub Banner */}
        <div className="bg-white border border-[#E5DED3] rounded-2xl p-7 sm:p-9 mb-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-6">
            <div className="w-16 h-16 rounded-full bg-[#F0ECE4] border border-[#E5DED3] flex items-center justify-center shrink-0">
              <Github className="w-7 h-7 text-[#292722]" />
            </div>

            <div>
              <p className="font-mono text-xs text-[#96805E]">@{githubUsername}</p>
              <h3 className="font-serif text-xl font-bold text-[#292722] mt-0.5">
                {name}
              </h3>
              <p className="text-sm text-[#6A6358] mt-1 max-w-md">
                Explore my coding journey, projects, repositories and contributions.
              </p>

              {/* Tabular Stats Row */}
              <div className="flex items-center gap-6 mt-4 pt-4 border-t border-[#E5DED3]">
                <div>
                  <div className="font-serif text-xl font-bold text-[#292722] tabular-nums">
                    {profile ? profile.public_repos : '—'}
                  </div>
                  <div className="text-[11px] uppercase tracking-wider font-semibold text-[#6A6358]">
                    Repositories
                  </div>
                </div>
                <div className="w-px h-8 bg-[#E5DED3]" aria-hidden="true" />
                <div>
                  <div className="font-serif text-xl font-bold text-[#292722] tabular-nums">
                    {profile ? profile.followers : '—'}
                  </div>
                  <div className="text-[11px] uppercase tracking-wider font-semibold text-[#6A6358]">
                    Followers
                  </div>
                </div>
                <div className="w-px h-8 bg-[#E5DED3]" aria-hidden="true" />
                <div>
                  <div className="font-serif text-xl font-bold text-[#292722] tabular-nums">
                    {profile ? profile.following : '—'}
                  </div>
                  <div className="text-[11px] uppercase tracking-wider font-semibold text-[#6A6358]">
                    Following
                  </div>
                </div>
              </div>
            </div>
          </div>

          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#292722] text-white text-xs font-semibold hover:bg-[#3A3630] transition-colors whitespace-nowrap shrink-0 self-start lg:self-center"
          >
            <Github className="w-4 h-4" />
            <span>Explore My GitHub</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Repositories Header */}
        <div className="flex items-center justify-between gap-4 mb-6">
          <h4 className="font-serif text-xl font-semibold text-[#292722]">
            Public Repositories
          </h4>
          <span className="text-xs font-medium text-[#6A6358]">
            Live via GitHub API
          </span>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="bg-white border border-[#E5DED3] rounded-2xl py-14 flex flex-col items-center justify-center gap-3 text-sm text-[#6A6358]">
            <div className="w-7 h-7 border-2 border-[#E5DED3] border-t-[#96805E] rounded-full animate-spin" />
            <p>Loading repositories…</p>
          </div>
        )}

        {/* Error State */}
        {!loading && errorMsg && (
          <div
            role="alert"
            className="bg-white border border-[#E5DED3] rounded-2xl py-12 px-6 text-center flex flex-col items-center gap-3"
          >
            <AlertCircle className="w-7 h-7 text-[#96805E]" />
            <p className="text-sm text-[#6A6358] max-w-md">{errorMsg}</p>
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-2 px-5 py-2 rounded-full border border-[#C9BFB0] text-xs font-semibold text-[#292722] hover:border-[#292722]"
            >
              View on GitHub <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        )}

        {/* Empty State */}
        {!loading && !errorMsg && repos.length === 0 && (
          <div className="bg-white border border-[#E5DED3] rounded-2xl py-12 px-6 text-center flex flex-col items-center gap-3">
            <Github className="w-8 h-8 text-[#96805E]" />
            <p className="text-sm text-[#6A6358] max-w-md">
              No public repositories yet. Push your first repository and it will appear here automatically.
            </p>
          </div>
        )}

        {/* Repo Cards Grid */}
        {!loading && !errorMsg && repos.length > 0 && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {repos.map((repo) => (
                <a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-white border border-[#E5DED3] rounded-xl p-6 flex flex-col justify-between gap-4 hover:border-[#96805E] transition-colors"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <BookOpen className="w-4 h-4 text-[#96805E] shrink-0" />
                        <span className="text-sm font-bold text-[#292722] truncate group-hover:text-[#96805E] transition-colors">
                          {repo.name}
                        </span>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-[#8C8477] shrink-0 group-hover:text-[#292722]" />
                    </div>
                    <p className="text-xs text-[#6A6358] leading-relaxed line-clamp-3">
                      {repo.description || 'No description provided.'}
                    </p>
                  </div>

                  <div className="flex items-center gap-4 text-xs text-[#6A6358] pt-3 border-t border-[#E5DED3] tabular-nums">
                    {repo.language && (
                      <span className="inline-flex items-center gap-1.5">
                        <span
                          aria-hidden="true"
                          className="w-2.5 h-2.5 rounded-full"
                          style={{
                            backgroundColor: LANG_COLORS[repo.language] || '#96805E',
                          }}
                        />
                        <span>{repo.language}</span>
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 text-[#96805E]" />
                      <span>{repo.stargazers_count}</span>
                    </span>
                    {repo.forks_count > 0 && (
                      <span className="inline-flex items-center gap-1">
                        <GitFork className="w-3.5 h-3.5 text-[#8C8477]" />
                        <span>{repo.forks_count}</span>
                      </span>
                    )}
                  </div>
                </a>
              ))}
            </div>

            <div className="mt-8 flex justify-center">
              <a
                href={`${githubUrl}?tab=repositories`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-[#C9BFB0] text-xs font-semibold text-[#292722] hover:border-[#292722] transition-colors"
              >
                <span>View All Repositories</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
