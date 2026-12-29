// The static copy built by scripts/buildPages.ts: single-player only, with no
// game server, account service or ads behind it. The build marks it with an
// audience that never resolves.
export function isStandaloneCopy(): boolean {
  return window.BOOTSTRAP_CONFIG?.jwtAudience === "invalid";
}
