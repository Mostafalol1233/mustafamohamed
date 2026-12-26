/** Turn a project website into an absolute HTTP(S) URL, or return null if empty or invalid. */
export function normalizeProjectUrl(value: string | null | undefined): string | null {
  const input = value?.trim();
  if (!input || /[\s\\\u0000-\u001f\u007f]/.test(input)) return null;

  // Only an explicit HTTP(S) URL, a protocol-relative URL, or a complete host is accepted.
  // In particular, "bmo" and "/bmo" are not enough to infer a real destination.
  let candidate: string;
  if (/^https?:\/\//i.test(input)) candidate = input;
  else if (input.startsWith("//")) candidate = `https:${input}`;
  else if (/^[a-z][a-z\d+.-]*:\/\//i.test(input) || /^[/?#]/.test(input)) return null;
  else candidate = `https://${input}`;

  try {
    const parsed = new URL(candidate);
    if (!["http:", "https:"].includes(parsed.protocol) || parsed.username || parsed.password) return null;
    const hostname = parsed.hostname.toLowerCase();
    if (!hostname.includes(".") && hostname !== "localhost" && !hostname.startsWith("[")) return null;
    if (!hostname.startsWith("[")) {
      const labels = hostname.replace(/\.$/, "").split(".");
      if (labels.some(label => !/^[a-z\d](?:[a-z\d-]{0,61}[a-z\d])?$/i.test(label))) return null;
    }
    // Keep the path, query, and fragment as entered rather than dropping or rebuilding them.
    return candidate;
  } catch {
    return null;
  }
}

/** Same normalization for writes, with a useful error for incomplete or invalid input. */
export function projectUrlForSave(value: string | null | undefined, label = "Project URL"): string | null {
  if (value == null || value.trim() === "") return null;
  const normalized = normalizeProjectUrl(value);
  if (!normalized) throw new Error(`${label}: enter a complete domain or an HTTP(S) URL, for example https://example.com/project.`);
  return normalized;
}

/** Repair the one known legacy record only; an admin replacement always wins. */
export function resolveProjectLiveUrl(project: {
  id: number; title: string; description: string; liveUrl?: string | null;
}): string | null {
  if (project.id === 23 && project.title.trim().toLowerCase() === "bmo" &&
      project.description.trim().replace(/\s+/g, " ").toUpperCase() === "ADVENTURE TIME PORTFOLIO 3D MODEL" &&
      project.liveUrl?.trim().toLowerCase() === "bmo") {
    return "https://bmo.iammo.dev/";
  }
  return normalizeProjectUrl(project.liveUrl);
}
