import path from "path";

export function isVercelServerless(): boolean {
  return process.env.VERCEL === "1";
}

export function hasGitHubStorageConfig(): boolean {
  return Boolean(process.env.GITHUB_TOKEN?.trim());
}

export function getGitHubRepoConfig() {
  return {
    token: process.env.GITHUB_TOKEN?.trim() || "",
    repo: process.env.GITHUB_REPO?.trim() || "manoob977-svg/irfansbe",
    branch: process.env.GITHUB_BRANCH?.trim() || "main",
  };
}

interface GitHubDirEntry {
  path: string;
  sha: string;
}

function buildGitHubHeaders(token: string, accept = "application/vnd.github+json", jsonBody = false): HeadersInit {
  return {
    Authorization: `Bearer ${token}`,
    Accept: accept,
    "X-GitHub-Api-Version": "2022-11-28",
    ...(jsonBody ? { "Content-Type": "application/json" } : {}),
  };
}

/**
 * Looks up a file's blob SHA via its parent directory listing so files >1MB work cleanly.
 */
async function getFileShaFromGitHub(filePath: string): Promise<string | undefined> {
  const { token, repo, branch } = getGitHubRepoConfig();
  const dirPath = path.posix.dirname(filePath);
  const dirQuery = dirPath === "." ? "" : `/${dirPath}`;
  const url = `https://api.github.com/repos/${repo}/contents${dirQuery}?ref=${encodeURIComponent(
    branch
  )}`;

  const res = await fetch(url, {
    headers: buildGitHubHeaders(token),
    cache: "no-store",
  });
  if (!res.ok) return undefined;

  const entries = (await res.json()) as GitHubDirEntry[] | GitHubDirEntry;
  if (Array.isArray(entries)) {
    return entries.find((item) => item.path === filePath)?.sha;
  }
  return entries.path === filePath ? entries.sha : undefined;
}

/**
 * Reads raw file contents directly from the configured GitHub repository branch (supports up to 100MB).
 */
export async function readRepoFileFromGitHub(
  filePath: string
): Promise<{ content: string }> {
  const { token, repo, branch } = getGitHubRepoConfig();
  const url = `https://api.github.com/repos/${repo}/contents/${filePath}?ref=${encodeURIComponent(
    branch
  )}`;

  const res = await fetch(url, {
    headers: buildGitHubHeaders(token, "application/vnd.github.raw+json"),
    cache: "no-store",
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(text || `GitHub read failed (${res.status}) for ${filePath}`);
  }

  return {
    content: await res.text(),
  };
}

/**
 * Creates or updates a file in the configured GitHub repository branch.
 */
export async function writeRepoFileToGitHub(
  filePath: string,
  buffer: Buffer,
  commitMessage: string
): Promise<{ rawUrl: string }> {
  const { token, repo, branch } = getGitHubRepoConfig();
  const apiUrl = `https://api.github.com/repos/${repo}/contents/${filePath}`;
  const existingSha = await getFileShaFromGitHub(filePath);

  const putRes = await fetch(apiUrl, {
    method: "PUT",
    headers: buildGitHubHeaders(token, "application/vnd.github+json", true),
    body: JSON.stringify({
      message: commitMessage,
      content: buffer.toString("base64"),
      branch,
      ...(existingSha ? { sha: existingSha } : {}),
    }),
  });

  if (!putRes.ok) {
    const errData = (await putRes.json().catch(() => ({}))) as { message?: string };
    throw new Error(errData.message || `GitHub write failed (${putRes.status}) for ${filePath}`);
  }

  return {
    rawUrl: `https://raw.githubusercontent.com/${repo}/${branch}/${filePath}`,
  };
}
