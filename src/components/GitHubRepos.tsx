import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { getGitHubRepos } from "@/lib/github";
import { portfolioData } from "@/data/portfolio";

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });
}

export default async function GitHubRepos() {
  const repos = await getGitHubRepos();

  return (
    <section
      id="github"
      className="mx-auto max-w-6xl px-6 py-20 sm:px-8 lg:px-12"
    >
      <Reveal>
        <SectionHeading
          eyebrow="GitHub"
          title="Recent repositories"
          description="A live view of selected repositories from my GitHub profile, showing active development and project depth."
        />
      </Reveal>

      {repos.length === 0 ? (
        <Reveal>
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8 text-slate-300 backdrop-blur">
            <p className="text-lg font-medium text-white">
              GitHub repositories could not be loaded right now.
            </p>
            <p className="mt-3 leading-7">
              You can still view all repositories directly on my GitHub profile.
            </p>
            <a
              href={portfolioData.github}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
            >
              View GitHub Profile
            </a>
          </div>
        </Reveal>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {repos.map((repo, index) => (
            <Reveal key={repo.id} delay={0.08 * index}>
              <article className="flex h-full flex-col rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur transition hover:-translate-y-1 hover:border-blue-400/20 hover:bg-white/10">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-xl font-semibold text-white">
                    {repo.name}
                  </h3>
                  <span className="rounded-full border border-blue-400/20 bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-100">
                    {repo.language || "Code"}
                  </span>
                </div>

                <p className="mt-4 flex-1 text-base leading-7 text-slate-300">
                  {repo.description || "Repository with implementation details and source code."}
                </p>

                <div className="mt-6 flex flex-wrap gap-3 text-sm text-slate-400">
                  <span>⭐ {repo.stargazers_count}</span>
                  <span>⑂ {repo.forks_count}</span>
                  <span>Updated {formatDate(repo.updated_at)}</span>
                </div>

                <div className="mt-6">
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
                  >
                    View Repository
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      )}
    </section>
  );
}