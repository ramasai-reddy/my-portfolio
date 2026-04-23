import { GitHubRepo } from "@/types/github";

const GITHUB_USERNAME = "ramasai-reddy";

export async function getGitHubRepos(): Promise<GitHubRepo[]> {
  try {
    const response = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`,
      {
        headers: {
          Accept: "application/vnd.github+json",
          Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
        },
        next: { revalidate: 3600 },
      }
    );

    const data = await response.json();

    // 🔥 Debug log (VERY IMPORTANT)
    console.log("GitHub API Response:", data);

    if (!response.ok) {
      throw new Error(
        data?.message || "Failed to fetch GitHub repositories"
      );
    }

    return data
      .filter((repo: GitHubRepo) => !repo.name.includes("portfolio"))
      .slice(0, 6);
  } catch (error) {
    console.error("GitHub fetch error:", error);
    return [];
  }
}