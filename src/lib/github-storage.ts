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

interface GitHubContentsResponse {
  sha: string;
  content?: string;
  encoding?: string;
  message?: string;
}

function buildGitHubHeaders(token: string, jsonBody = false): HeadersInit {
  return {
    Authorization: `Bearer ${token}`,
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    ...(jsonBody ? { "Content-Type": "application/json" } : {}),
  };
}

/**
 * Reads a file directly from the configured GitHub repository branch.
 */
export async function readRepoFileFromGitHub(
  filePath: string
): Promise<{ content: string; sha: string }> {
  const { token, repo, branch } = getGitHubRepoConfig();
  const url = `https://api.github.com/repos/${repo}/contents/${filePath}?ref=${encodeURIComponent(
    branch
  )}`;

  const res = await fetch(url, {
    headers: buildGitHubHeaders(token),
    cache: "no-store",
  });

  const data = (await res.json()) as GitHubContentsResponse;
  if (!res.ok || !data.content) {
    throw new Error(data.message || `GitHub read failed (${res.status}) for ${filePath}`);
  }

  const cleanBase64 = data.content.replace(/\s+/g, "");
  return {
    content: Buffer.from(cleanBase64, "base64").toString("utf8"),
    sha: data.sha,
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

  let existingSha: string | undefined;
  const checkRes = await fetch(`${apiUrl}?ref=${encodeURIComponent(branch)}`, {
    headers: buildGitHubHeaders(token),
    cache: "no-store",
  });
  if (checkRes.ok) {
    const checkData = (await checkRes.json()) as GitHubContentsResponse;
    existingSha = checkData.sha;
  }

  const putRes = await fetch(apiUrl, {
    method: "PUT",
    headers: buildGitHubHeaders(token, true),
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
