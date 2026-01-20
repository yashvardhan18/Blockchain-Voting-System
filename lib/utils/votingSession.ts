export const VOTING_END_AT_KEY = "voting_end_at_v1";

function hasWindow() {
  return typeof window !== "undefined";
}

export function getVotingEndAt(): number | null {
  if (!hasWindow()) return null;
  try {
    const raw = window.localStorage.getItem(VOTING_END_AT_KEY);
    if (!raw) return null;
    const n = Number(raw);
    return Number.isFinite(n) ? n : null;
  } catch {
    return null;
  }
}

export function setVotingWindowMs(durationMs: number): number | null {
  if (!hasWindow()) return null;
  const endAt = Date.now() + Math.max(1_000, durationMs);
  try {
    window.localStorage.setItem(VOTING_END_AT_KEY, String(endAt));
  } catch {
    // ignore
  }
  return endAt;
}

export function clearVotingWindow(): void {
  if (!hasWindow()) return;
  try {
    window.localStorage.removeItem(VOTING_END_AT_KEY);
  } catch {
    // ignore
  }
}

export function getVotingState(now: number = Date.now()) {
  const endAt = getVotingEndAt();
  const isActive = endAt ? now < endAt : false;
  const remainingMs = endAt ? Math.max(0, endAt - now) : 0;
  return { endAt, isActive, remainingMs };
}

export function formatMmSs(ms: number) {
  const total = Math.max(0, Math.floor(ms / 1000));
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

