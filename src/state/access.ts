/** Party without Premium: one free game per player, after that a short video opens it for a game. */
export function partyFree(p: { premium: boolean; partyTrialUsed: boolean }): boolean {
  return p.premium || !p.partyTrialUsed;
}
